const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const rootDir = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'manifest.json'), 'utf8'));
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

const includePatterns = [
  'manifest.json',
  'options.html',
  'popup.html',
  'LICENSE',
  'src',
  'assets',
  'fonts',
  'licenses'
];

function getAllFiles(dir, base = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const rel = path.join(base, entry.name);
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...getAllFiles(full, rel));
    } else {
      if (entry.name === 'misans-vf.ttf') continue;
      files.push({ full, zipPath: rel.replace(/\\/g, '/') });
    }
  }
  return files;
}

const fileList = [];
for (const item of includePatterns) {
  const fullPath = path.join(rootDir, item);
  if (!fs.existsSync(fullPath)) continue;
  const stat = fs.statSync(fullPath);
  if (stat.isDirectory()) {
    fileList.push(...getAllFiles(fullPath, item));
  } else {
    fileList.push({ full: fullPath, zipPath: item });
  }
}

function createZip(entries) {
  const localHeaders = [];
  const centralHeaders = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf8');
    const uncompressedData = entry.data;
    const crc = zlib.crc32(uncompressedData);
    const isCompressed = /\.(woff2|png|jpg|jpeg|webp)$/i.test(entry.name);
    let method = 0;
    let compressedData = uncompressedData;

    if (!isCompressed) {
      const deflated = zlib.deflateRawSync(uncompressedData);
      if (deflated.length < uncompressedData.length) {
        method = 8;
        compressedData = deflated;
      }
    }

    const d = new Date();
    const dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (Math.floor(d.getSeconds() / 2));
    const dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();

    const localHeader = Buffer.alloc(30 + nameBuf.length);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0800, 6);
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compressedData.length, 18);
    localHeader.writeUInt32LE(uncompressedData.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);
    nameBuf.copy(localHeader, 30);

    const centralHeader = Buffer.alloc(46 + nameBuf.length);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compressedData.length, 20);
    centralHeader.writeUInt32LE(uncompressedData.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);
    nameBuf.copy(centralHeader, 46);

    localHeaders.push(localHeader, compressedData);
    centralHeaders.push(centralHeader);
    offset += localHeader.length + compressedData.length;
  }

  const centralDirOffset = offset;
  const centralDirSize = centralHeaders.reduce((sum, h) => sum + h.length, 0);

  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDirSize, 12);
  eocd.writeUInt32LE(centralDirOffset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localHeaders, ...centralHeaders, eocd]);
}

const entries = fileList.map(f => ({
  name: f.zipPath,
  data: fs.readFileSync(f.full)
}));

const zipBuffer = createZip(entries);
const versionZipName = `typefold-v${manifest.version}.zip`;
const versionZipPath = path.join(distDir, versionZipName);
const genericZipPath = path.join(distDir, 'typefold.zip');

fs.writeFileSync(versionZipPath, zipBuffer);
fs.writeFileSync(genericZipPath, zipBuffer);

console.log(`Successfully built Typefold v${manifest.version}:`);
console.log(`- Files packaged: ${entries.length}`);
console.log(`- Output: dist/${versionZipName} (${(zipBuffer.length / (1024 * 1024)).toFixed(2)} MB)`);
console.log(`- Output: dist/typefold.zip`);
