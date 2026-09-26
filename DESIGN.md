---
name: Typefold Website
description: A calm reading surface that lets typography demonstrate the extension.
colors:
  ground: "#f3f4f0"
  paper: "#fcfcf9"
  ink: "#1b211e"
  muted: "#555e58"
  soft: "#717b74"
  rule: "#cbd2ca"
  accent: "#1f6b4f"
  accent-ink: "#f7faf7"
  tint: "#e5ece6"
  specimen: "#e9eee7"
  focus: "#1f6b4f"
  ground-dark: "#171d19"
  paper-dark: "#202822"
  ink-dark: "#f0f4ee"
  muted-dark: "#b3bdb4"
  soft-dark: "#9ba99e"
  rule-dark: "#3b493e"
  accent-dark: "#7ccfa0"
  accent-ink-dark: "#102219"
  tint-dark: "#25342a"
  specimen-dark: "#27352b"
  focus-dark: "#9be8b8"
typography:
  display:
    fontFamily: "Harmony TC, system-ui, sans-serif"
    fontSize: "clamp(48px, 5.2vw, 76px)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-.035em"
  headline:
    fontFamily: "Harmony TC, system-ui, sans-serif"
    fontSize: "clamp(31px, 3.6vw, 54px)"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-.027em"
  title:
    fontFamily: "Harmony TC, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.5
  body:
    fontFamily: "Harmony TC, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Harmony TC, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
  mono:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  option: "8px"
  control: "10px"
  card: "14px"
  frame: "16px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.control}"
    padding: "11px 23px"
    height: "52px"
  font-option:
    textColor: "{colors.muted}"
    rounded: "{rounded.option}"
    padding: "7px 11px"
  font-option-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.option}"
    padding: "7px 11px"
  specimen-frame:
    backgroundColor: "{colors.specimen}"
    rounded: "{rounded.frame}"
    padding: "18px"
  specimen-sheet:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "32px 38px 27px"
  showcase-card:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.card}"
---

# Design System: Typefold Website

## Overview

**Creative North Star: "The Reading Sheet"**

The website is a restrained reading surface for a font extension. Type is the main visual material: visitors encounter a working type specimen in the hero, then see the bundled font families at their actual weights in a second set of specimens. The paper-fold photograph provides one quiet physical analogy for changing a page's reading surface.

The palette extends the extension's neutral interface and dark-green enabled state into a cool paper-like site. Sections change tone without heavy decoration. Dark mode keeps the same hierarchy and component geometry while remapping the color roles through `prefers-color-scheme`.

**Key Characteristics:**

- Traditional Chinese headlines and reading copy carry the page; Latin and code appear where they demonstrate a font.
- A green accent identifies the main action, active type option, links, and small technical labels.
- Wide desktop whitespace becomes a single reading column on narrow screens.
- Flat surfaces, fine rules, and tonal layers provide structure without shadows.

## Colors

The light theme uses cool off-white surfaces and deep charcoal-green text; the dark theme maps the same roles to near-black green surfaces and a lighter mint accent. The YAML colors are the site's `site.css` custom properties: unqualified names are the light values, and `-dark` names are the `prefers-color-scheme: dark` overrides.

### Primary

- **Enabled Green** (`accent` / `accent-dark`): the primary button, selected font option, inline code, and link emphasis. `accent-ink` / `accent-ink-dark` keeps text legible on it.
- **Focus Green** (`focus` / `focus-dark`): the visible keyboard outline; it is deliberately stronger in dark mode.

### Neutral

- **Cool Ground** (`ground` / `ground-dark`): the page body and alternating open sections.
- **Reading Paper** (`paper` / `paper-dark`): contained reading surfaces and full-width section bands.
- **Main Ink** (`ink` / `ink-dark`): headings and primary copy.
- **Quiet Ink** (`muted` / `muted-dark`): descriptions, navigation, and secondary information; `soft` / `soft-dark` is reserved for the specimen micro label.
- **Fine Rule** (`rule` / `rule-dark`): separators and the specimen outline.
- **Green Wash** (`tint` / `tint-dark`) and **Specimen Mat** (`specimen` / `specimen-dark`): section and specimen framing tones.

**The One Accent Rule.** Green marks action, selection, and small technical emphasis; the large reading surfaces stay neutral.

## Typography

**Display and body font:** locally hosted HarmonyOS Sans TC as `Harmony TC`, with system sans-serif fallback. **Brand and Latin specimen:** locally hosted Inter Variable. **Code and measurement:** locally hosted JetBrains Mono Variable. The site uses its own local font files instead of a remote font service.

**Character:** strong Chinese headlines and generous line height make the site read like an editorial sample. The font specimens show the product's actual families rather than using type as decorative filler.

### Hierarchy

- **Display:** bold Harmony TC (700; `clamp(48px, 5.2vw, 76px)`; 1.18 line height) for the hero. It tightens at the 1100px, 767px, and 560px breakpoints.
- **Headline:** bold Harmony TC (700; `clamp(31px, 3.6vw, 54px)`; 1.3 line height) for section headings, with a smaller mobile clamp.
- **Title:** bold Harmony TC (700; 20px; 1.5 line height) for capability headings; 19px at the narrow breakpoint.
- **Body:** Harmony TC (400; 16px; 1.65 line height) is the base; longer explanatory copy rises to 17–18px and roughly 1.8 line height.
- **Label:** Harmony TC (500; 14px) for navigation and small interface text. Font family names use Inter Variable (600; 13px), and micro labels use JetBrains Mono.
- **Mono:** JetBrains Mono (500; 13px; 1.5 line height) for code fragments, specimen code, and numbered installation steps.

**The Type Is the Demonstration Rule.** Let Chinese, Latin, and code samples show the differences between the bundled families. Keep explanatory text readable before asking it to be expressive.

## Layout

The centered shell is capped at 1320px. Its side margins are 40px on wide screens, 28px below 1100px, and 18px below 767px. The hero, manifesto, capability, privacy, and install sections use paired desktop columns with generous gaps; the hero specimen sits beside the promise as the first interactive proof. Vertical section padding is generally around 80–155px on desktop and 76–80px on mobile.

At 767px and below, the paired sections stack into one column and the header retains the brand and install link while hiding the central navigation. The font showcase becomes a main card above its two smaller cards; those two cards also stack below 560px. Capability rows remain paired down to 560px, then become single-column. The specimen keeps its controls directly beneath the sample at every size.

**The Reading Column Rule.** Maintain a clear text measure in descriptive copy, then spend remaining width on the specimen, paper image, or spacious separation.

## Elevation & Depth

There are no box shadows. Adjacent tones, a 1px fine rule, and nested surfaces establish depth. The specimen uses a tinted outer mat around a paper inner sheet; font showcase cards sit on the green-wash band. The primary button lifts 2px on hover and returns on active. Reduced-motion preference removes the site's transitions and smooth scrolling.

**The Flat Surface Rule.** Separate content with tone and fine borders; reserve movement for interactive feedback.

## Shapes

Soft corners belong to the interactive and illustrative surfaces: font options use an 8px radius, buttons and the specimen sheet 10px, font cards 14px, and the specimen frame and cropped paper-fold image 16px. Dividers remain straight and thin. The page relies on rectangular sheets and subtle curves rather than floating panels.

## Components

### Primary button and text link

The filled action is compact and confident: enabled green with contrasting ink, 10px corners, a 52px minimum height, and 11px by 23px internal padding. Hover darkens it in light mode or lightens it in dark mode and lifts it 2px over 0.2 seconds. The adjacent secondary action is a bold text link with a 2px green underline offset by 7px. Keyboard focus uses the site-wide 3px outline with 4px offset.

### Navigation

The desktop header centers three quiet 14px links between the brand and an underlined install link. Hover turns navigation green. On narrow screens the central links disappear; the brand and install link remain. The footer uses smaller muted text links and an underline on hover.

### Interactive specimen

The outer mat uses `specimen` and a fine border around a `paper` sheet. The sheet contains a mono micro label, a large Chinese reading sample, a paragraph, a Latin sentence, and a code line. The three font options are bordered 8px controls; the selected option fills with enabled green and exposes `aria-pressed`. A native range input, tinted green, changes the paragraph from 16px to 26px and reports the value beside it. The page explicitly labels this as a website demonstration.

### Font showcase cards

The main HarmonyOS card and smaller Inter and JetBrains Mono cards use paper surfaces, 14px corners, and prominent samples set in their respective local fonts. Small green family labels identify each specimen; muted notes explain the family and weight range. In dark mode, the cards use the deeper card surface defined in the CSS dark override.

### Feature and installation rows

Capability content uses fine top rules, a bold label, and a quieter description in paired columns. Installation steps use the same ruled rhythm and two-digit green mono counters. These remain plain content rows instead of raised cards.

## Do's and Don'ts

### Do:

- **Do** make real type samples the focus when presenting font choices, including Chinese reading text and the relevant Latin or code face.
- **Do** use the enabled-green role for actions, selected options, focus, and restrained technical emphasis.
- **Do** preserve the single-column reading flow below 767px and keep the specimen controls attached to their sample.
- **Do** use locally hosted product fonts and retain visible keyboard focus.

### Don't:

- **Don't** replace the flat, tonal surface structure with decorative shadows.
- **Don't** let the paper-fold image compete with the working type specimen; it supports the page's material character.
- **Don't** make the specimen's controls appear to change browser settings; their scope is the on-page example.
