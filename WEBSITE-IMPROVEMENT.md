# Website improvement brief

Help someone understand the product, try its most useful feature and take the next step with confidence. A visitor should recognize the product even if you cover the logo.

## Start with the visitor

Fill in this sentence for each site. "When ___, I want to ___ so I can ___." Pick one primary action and one question the visitor needs answered before acting. Write down the current revision, live URL and date. Save the first screen and the result of the main interaction on a phone and desktop.

## What to change and how to judge it

| Goal | Design choice | Check |
| --- | --- | --- |
| Make the promise specific | Use the visitor's language and show a real result beside it | Can someone explain the product and find the next step after a glance? |
| Give the site its own identity | Borrow type, color and details from the product. Draw a small mark for browser tabs | Check at 16 and 32 pixels on light and dark backgrounds |
| Make reading easy | Set a clear type scale and leave room between letters and lines | Check wrapping at 320 and 375 pixels, desktop and 200% zoom |
| Keep actions within reach | Use short link names and a compact header on long pages | Scroll, follow a deep link and tab back. Keep headings and focus visible |
| Show the effect of a choice | Put the control and its result in one view | Try each option with touch and keyboard. Repeat with reduced motion |
| Earn trust | Show prices, limits and data choices near the action | Check claims against the product. Test links and the path without scripts |
| Keep delivery safe and fast | Ship only public files. Limit third-party requests | Compare requests and bytes on a cold load. Check live HTTPS, headers and error pages |

## Using libraries

Name the problem before browsing examples. Save a reference and describe the one behavior worth borrowing. Compare a native control, a small local implementation and a dependency. Check license, maintenance, accessibility, download cost and data sent off site before adding code. Keep motion short and optional. Remove an effect if it hides a result or delays a click.

## Before and after

Repeat the same steps with the same viewport, browser, color scheme and content. Pair screenshots with a measurement. Record what still needs a human review. A faster interaction in a test does not establish more sales.

| Task and viewport | Before and evidence | After and evidence | Remaining issue or owner |
| --- | --- | --- | --- |
| First visit | | | |
| Primary action | | | |
| Mobile and keyboard | | | |
| Live deployment | | | |

## Stack pilot, 19 December 2026

When I get to the bench, I want to see what I lifted last time so I can start my next set. The main action is downloading Stack. Explain what works free and whether an account is required.

Baseline c7a07db at stack.lauterstar.com. Chrome measured an 85px headline with -4.66px spacing at 1366px. At 375 by 844 the header took 117px and the theme preview began at 955px. Live HTTPS returned none of the six headers in deploy/stack.htaccess.

1. Document the hosting fix and a repeatable release check.
2. Simplify the shared header and browser mark. Keep the app icon intact.
3. Give the headline room, remove the rings and show one real set. Keep suggested targets labeled Pro.
4. Put theme choices beside the result. Borrow the selection feedback from [HorizonX sliding tabs](https://horizonx.so/explore/animated-sliding-tabs) using local CSS and buttons.
5. Compare the same screens and check navigation, downloads, screenshots and theme selection. Record production separately.

## Stack results

Compare the live baseline with the local 52px header revision. Both captures use Chrome at 844px high. The desktop uses dark mode and the phone uses light mode. The transition row compares the previous header revision a0c3dbf with the new layout at the same heading position. The Themes screenshots show the same selection without scrolling.

| Screen | Before | After |
| --- | --- | --- |
| Desktop, 1366px | ![Old homepage](docs/stack-2026-12-19/home-before.png) | ![New homepage](docs/stack-2026-12-19/home-after.png) |
| Routine to progress, 1366px | ![Former divided sections](docs/stack-2026-12-19/transition-before.png) | ![Full-width progress section](docs/stack-2026-12-19/transition-after.png) |
| Phone, 375px | ![Old phone header](docs/stack-2026-12-19/phone-before.png) | ![New phone header](docs/stack-2026-12-19/phone-after.png) |
| Dracula, 375px | ![Old theme choice](docs/stack-2026-12-19/themes-before.png) | ![New theme choice](docs/stack-2026-12-19/themes-after.png) |

| Check | Before | After |
| --- | --- | --- |
| Desktop headline size and spacing | 84.7px, -4.66px | 70.3px, -1.76px |
| Phone header | 117px, scrolls away | 52px, stays visible with menu closed |
| Theme preview top on phone | 955px, off screen | 312px, whole image visible |
| Try a workout | Link below the progress section | Hero link jumps to the interactive demo on the homepage |
| Browser mark | Square background | Original app plate layers at four sizes |
| Selected homepage files | 321,604 bytes | 321,082 bytes |

File totals include HTML, CSS, page scripts, header mark, store badge and logger image before compression. The homepage now includes the navigation script and the shared workout demo scripts. No third-party code or fonts were added. These figures do not measure load time.

Chrome checks covered all 11 pages at widths from 320 to 1366px, including both appearances at 375 and 1366px. Tested keyboard menu dismissal, theme selection, screenshot viewing, logging, resting and repeating. The 375px check also covered navigation with scripts disabled. Checked local paths, fragments, element nesting and structured data in the public package.

The host administrator still needs to apply and verify the HTTPS policy. See README.md. Check the final tab mark in Safari and confirm that first-time visitors understand the headline. No visitor study or conversion test has run.
