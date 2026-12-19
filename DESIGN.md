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

The Training room branch pairs gym photography with the original plate mark and native app screenshots. See [the comparison](WEBSITE-IMPROVEMENT.md) for the earlier concepts.

## Colors

The frontmatter describes the base document palette. Reading pages follow the system appearance. Home, Pro and Support use black in both appearances. Mint marks workout controls. Pro uses bronze. Themes changes the page, header and controls together without altering the original screenshots or storing a preference.

## Typography

Display headings use Avenir Next Condensed with Arial Narrow, Impact and system fallbacks. Short labels use monospace. Body text stays in the system sans serif. No fonts are downloaded.

## Layout

The four main pages use a 1344px container with fluid gutters. Home pairs a full-width photograph with a working sample set. The tour pins its phone at widths of at least 801px and heights of at least 650px. Smaller screens use buttons to change the text and image together. Pro puts the bar calculator before feature details and plans. Support pairs search and contact information with grouped answers.

## Components

- The sticky header keeps the original plates, Stack™ and download badge. A pill identifies the current page. At 920px the links move into a menu. They wrap when scripts are off.
- Themes fans three phones around the active screenshot. Buttons and swipes select the next preview.
- Native disclosure controls keep answers accessible without search.
- A thin line shows reading progress in browsers with scroll timelines. Reduced motion removes the animation.
- The homepage sample resets on reload. Its short rest timer is for demonstration only.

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
