---
name: Stack website
description: Black, warm white and real app screens for a calmer training session.
colors:
  accent: "#191919"
  accent-hover: "#545454"
  bg: "#faf9f6"
  surface: "#efeeeb"
  text: "#171717"
  muted: "#595854"
  line: "#d5d4d0"
  panel: "#000000"
  panel-text: "#faf9f6"
  panel-muted: "#bcbab6"
  on-accent: "#ffffff"
  focus: "#0f766e"
  dark-bg: "#000000"
  dark-surface: "#181818"
  dark-text: "#faf9f6"
  dark-muted: "#afaeaa"
  dark-accent: "#f5f4f1"
  dark-accent-hover: "#c8c7c4"
  dark-line: "#363636"
  dark-focus: "#14b8a6"
rounded:
  radius: "16px"
  radius-phone: "32px"
spacing:
  xs: "4px"
  s: "8px"
  m: "16px"
  l: "24px"
  xl: "40px"
  xxl: "72px"
  section: "112px"
---

# Design System: Stack website

## Overview

The built world is Balanced Luxury: black, stone and warm white, the approved plate mark, system type and unchanged native app screenshots. The static marketing site leads with customer benefits and uses app screens as proof. Its restrained visual language carries across the home, Pro, personalisation and document pages.

This record describes the current HTML, CSS and small JavaScript implementation. See WEBSITE-IMPROVEMENT.md for the latest comparison. Release checks remain in `RELEASE-2.0.md`; this record does not verify the app, publication or legal content.

## Colors

The frontmatter records the semantic palette from `assets/styles.css`. Warm white supports long reading. The black masthead frames the workout logger in both appearances. Muted text and thin lines separate supporting content without adding decoration.

The website follows `prefers-color-scheme`. Dark mode replaces the background, surface, text, muted, accent, hover, line and focus roles with their dark counterparts. Its on-accent role uses the panel color. The Pro panel keeps its own text and background pairing in both modes.

Current-page underlines and keyboard focus rings use Forest teal. The lighter teal is for dark surfaces. Navigation text stays neutral.

## Typography

Body copy and headings use the system stack `-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif`. The homepage title and section headlines use the local italic serif stack for emphasis. The first line caps at 100px with -0.025em spacing. The italic word below it uses a larger size. The dial labels use the system monospace font. No downloaded fonts.

Headings use tight tracking, balanced wrapping and a 1.08 line height. Desktop display size is `clamp(2.7rem, 5.6vw, 5.2rem)` at weight 600; section headings use `clamp(2rem, 4vw, 3.6rem)`. Body text is 17px with a 1.6 line height, falling to 16px on phones. Buttons use weight 650. Captions and small notes use the muted role.

## Layout

A centered container caps at 1160px with 24px side padding. The homepage pairs One more rep with an interactive weight plate. Plan, Lift and Rest switch between native screenshots. A strength chart follows, with the estimate and change above it. The full barbell demo stays on Pro. Pro uses the same detail system. Focused document pages use narrower reading widths.

At 920px navigation moves into a menu. At 740px the hero, demo and theme picker stack. At 600px plan choices stack. The homepage uses 72px gaps between sections, reduced to 48px on phones. Homepage section headings use `clamp(1.75rem, 3.4vw, 3.05rem)`. Screenshots retain their original proportions at every width.

## Elevation & Depth

The homepage masthead extends to the viewport edges. Whitespace separates homepage sections. The homepage uses a black plate with a teal progress ring. The Pro page pairs a light barbell view with dark controls. Thin dividers separate individual questions.

## Shapes

Buttons and grouped surfaces share the standard radius. App screenshot corners use the phone radius, reduced to 28px on mobile. The touch icon keeps its established artwork. Screenshot details use CSS clipping and uniform scaling. Each opens the unchanged full image; source artwork is never reconstructed or recolored.

## Components

- **Buttons:** primary links pair accent and on-accent colors with a hover color. Secondary links have a line border. Standard buttons have a 48px minimum height. The workout demo uses teal for logging a set.
- **Focus:** keyboard focus has a 3px outline using the focus token, offset by 5px. The skip link appears on focus.
- **Navigation:** compact text links use accent color and underlining on hover or the current page. The 52px sticky header stays black on every page in both appearances. It pairs the app’s original plate layers with Stack™ and keeps the download visible. Without scripts mobile links wrap below it. The small mark uses transparent plates.
- **Theme preview:** 56px minimum-height buttons select unchanged Forest, Dracula or Barbie screenshots. Selection updates the image, alternate text, description and `aria-pressed`. The selected color also appears behind the phone and around the selected button.
- **Plans and closing panels:** rounded surfaces use either a line border or the surface role, with token spacing.
- **Questions:** native details and summary controls expand supporting answers. Thin dividers separate entries.
- **Motion:** Sections rise 16px as they enter view in browsers with scroll animations. Reduced motion disables the rise and smooth scrolling.

## Do's and Don'ts

- **Do** use semantic CSS properties for visual colors and repeated dimensions.
- **Do** retain the system font stack, approved plate mark and original app screenshots.
- **Do** pair short benefit copy with readable app proof and a clear download action.
- **Do** keep keyboard focus, image descriptions, responsive layouts and reduced motion support.
- **Don't** invent testimonials, ratings, prices or promised training results.
- **Don't** tint app screenshots or replace them with imagined interfaces.
- **Don't** add a framework, build dependency or downloaded font for this static site.

## App Store and company links

All download actions use the existing official black App Store badge, with its original artwork and proportions. Standard buttons remain for internal page actions. Each footer links to More apps from Lauterstar.

## Screenshot viewing

Detail links open a native dialog with a sticky Close control. Escape dismisses it and focus returns to the opening link. Keyboard focus stays on the sole dialog control. Direct image links work without JavaScript. Mobile headings, navigation and footer links wrap at enlarged text sizes.
