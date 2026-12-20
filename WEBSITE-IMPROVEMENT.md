# Website improvement brief

**Start with the [Training Room report and reuse checklist](docs/training-room/README.md).** It covers the redesign merged at `12d66cf`. The earlier comparisons below show how it evolved.

Help someone understand the product, try its most useful feature and take the next step with confidence. A visitor should recognize the product even if you cover the logo.

## Start with the visitor

Fill in this sentence for each site. "When ___, I want to ___ so I can ___." Pick one primary action and one question the visitor needs answered before acting. Write down the current revision, live URL and date. Save the first screen and the result of the main interaction on a phone and desktop.

## What to change and how to judge it

| Goal | Design choice | Check |
| --- | --- | --- |
| Make the promise specific | Use the visitor's language and show a real result beside it | Can someone explain the product and find the next step after a glance? |
| Give the site its own identity | Borrow type, color and details from the product. Use the approved mark at tab size | Check at 16 and 32 pixels on light and dark backgrounds |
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

## Training Room, merged 19 December 2026

Compare the [plate concept at f6eeb3b](#one-more-rep-experiment) with the new [desktop opening](docs/training-room/home.png) and [phone opening](docs/training-room/phone.png). The first experiment put the demo on a plate. The second uses original barbell art to set the scene and puts working controls beside the lift. The tradeoff is that visitors scroll to see the first real app screen. Test whether someone can identify the app and log a sample set before scrolling. No conversion data yet.

- [Workout tour](docs/training-room/tour.png). A pinned phone follows Plan, Lift and Rest. Compact screens use direct choices. The moving selection draws on [HorizonX sliding tabs](https://horizonx.so/explore/animated-sliding-tabs).
- [Pro](docs/training-room/pro.png). A warm accent separates the paid tools. Try loading a bar before comparing plans. A selector replaces four consecutive feature sections.
- [Themes](docs/training-room/themes.png). The [Kobra](https://kobra.systems/) carousel reference informed the neighboring previews. Tap either phone or use a labeled button to change the whole page. The [beUI](https://beui.dev/) motion reference informed the coordinated color and position changes.
- [Support](docs/training-room/support.png). Search the answers as well as the questions. Keep contact information accessible when there are no matches.

The references informed behavior. All implementation is local HTML, CSS and JavaScript. No component packages, web fonts or remote image requests. See [image sources](assets/images/PROVENANCE.md).

## One more rep experiment

Branch `design/one-more-rep` starts at c9f1dcd. The original report below covers the earlier main branch. This branch asks whether trying a set first gives a clearer sense of the product than seeing a phone first.

| Main | Experiment |
| --- | --- |
| [Desktop logger](docs/stack-2026-12-19/home-after.png) | [Working plate dial](docs/one-more-rep/desktop.png) |
| [Phone homepage](docs/stack-2026-12-19/phone-after.png) | [Phone counter](docs/one-more-rep/phone.png) |
| Separate routine, logger and Lock Screen examples | [Plan, Lift and Rest selector](docs/one-more-rep/tour.png) |

The dial starts at eight reps on a 135 lb bench press. Adjust from one to twelve, log, rest for fifteen seconds or skip, and reset. No set leaves the page. The plate is original web artwork. The full calculator stays on Pro. With scripts disabled the logger and all three tour screens remain available.

The large serif word and monospace details draw on the saved Clash article. The progress section borrows the score hierarchy from Apple Sports. The three tour buttons use a sliding indicator inspired by HorizonX, implemented locally with CSS. Reduced motion skips the slide. No external code or font is needed.

Tradeoff to test with visitors: the first screen gives them a working control but delays the first native screenshot. Check whether they can identify Stack as a workout log, find the app preview and distinguish the website demo from the app.

## Stack pilot, 19 December 2026

When I get to the bench, I want to see what I lifted last time so I can start my next set. The main action is downloading Stack. Explain what works free and whether an account is required.

Baseline c7a07db at stack.lauterstar.com. Chrome measured an 85px headline with -4.66px spacing at 1366px. At 375 by 844 the header took 117px and the theme preview began at 955px. Live HTTPS returned none of the six headers in deploy/stack.htaccess.

1. Document the hosting fix and a repeatable release check.
2. Simplify the shared header and browser mark. Keep the app icon intact.
3. Give the headline room, remove the rings and show one real set. Keep suggested targets labeled Pro.
4. Put theme choices beside the result. Make the selected theme clear on a phone.
5. Compare the same screens and check navigation, downloads, screenshots and theme selection. Record production separately.

## What the references changed in the first redesign

This pass kept the two-column hero, system type, black background and real screenshots. The largest change was moving working features into the homepage. The separate Pro and Themes pages still work.

| Reference | Applied to Stack | Left out or already present |
| --- | --- | --- |
| [OpenAI](https://openai.com/) Stories screenshot | Separate routines and progress with whitespace. Give the chart its own row. | The black background was already part of Stack. We skipped the thumbnail grid. |
| [Apple](https://www.apple.com/) navigation screenshot and [Lauterstar](https://lauterstar.com/) | Keep navigation accessible while scrolling. Use a smaller wordmark, shorter labels and a compact phone menu. | The teal current-page underline already existed. We skipped Apple's contrasting product tiles. |
| [HorizonX sliding tabs](https://horizonx.so/explore/animated-sliding-tabs) | A loose reference for making the active choice stand out. Stack adds swatches, an accent border and a matching glow behind the phone. | Stack already had selectable buttons and screenshot switching. There is no sliding indicator or imported component. |
| Stack app and saved design examples | Use the app's original three plate layers, a local italic serif and a real set as the headline idea. Use the selected theme to color its surroundings. | The app and touch icons remain intact. |

The scroll effect uses local CSS. Supporting browsers move sections up 16px and fade them in from 75% opacity. Reduced motion skips both effects. No library supplied the animation. Transitions.dev, affectUI, Libraries.dev, Bencho, BoardUI, beUI, Arc UI and Kobra remain references for future exploration. The shared reference list and selection checklist live in `~/Developer/BestPractices/practices/websites.md`.

## Stack results from the first redesign

Compare the live baseline with the updated homepage at c6b3ef6. The captures use Chrome at 844px high. The desktop uses dark mode and the phone uses light mode. The transition row compares the intermediate layout at a0c3dbf with the new layout at the same heading position. The Themes screenshots show the same selection without scrolling.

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
| Routines to progress on desktop | 112px bottom padding, a divider and 72px top padding | One 72px gap, reduced to 48px on phones |
| Section headings at 1366px | 54.6px | 46.4px |
| Try a workout | Link below the progress section opens Pro | Hero link jumps to the shared demo on the homepage |
| Theme selection | On the Themes page | On both the homepage and Themes page |
| Lock Screen | Two columns with a repeated Pro caption | Centered preview with one compatibility note |
| Browser mark | Square background | Original app plate layers at four sizes |
| Selected homepage files | 321,604 bytes | 321,082 bytes |

File totals include HTML, CSS, page scripts, header mark, store badge and logger image before compression. The homepage now includes the navigation script and the shared workout demo scripts. No third-party code or fonts were added. These figures do not measure load time.

Chrome checks covered all 11 pages at widths from 320 to 1366px, including both appearances at 375 and 1366px. Tested keyboard menu dismissal, theme selection, screenshot viewing, logging, resting and repeating. The 375px check also covered navigation with scripts disabled. Checked local paths, fragments, element nesting and structured data in the public package.

The six live headers were missing at the initial check. The repository now includes an nginx snippet and a GET check. The host administrator still needs to apply and verify the HTTPS policy. See README.md. Check the final tab mark in Safari and confirm that first-time visitors understand the headline. No visitor study or conversion test has run.
