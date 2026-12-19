# Stack | From a screenshot to a working set

19 December 2026 · [Reference implementation](https://github.com/gnielsen993/FitTrackerWebsite/tree/12d66cf7f04ab0b5b15bdbdcdb102351732ac721) · [Full change set](https://github.com/gnielsen993/FitTrackerWebsite/compare/c9f1dcd0126b3675853ef6f1026cd917cb903bab...12d66cf7f04ab0b5b15bdbdcdb102351732ac721) · [Public site](https://stack.lauterstar.com/)

![Stack homepage with the lifter on the left, barbell on the right and the working set controls below it](home.png)

**Start with a moment your visitor recognizes. Give them one small part of the product to try in that moment.** On Stack, someone has just lifted the bar. They want to remember the last set and log this one. The photograph, headline and controls all describe those same few seconds.

## What changed between the three versions

| First redesign | Plate experiment | Training Room |
| --- | --- | --- |
| [![Logger beside a text introduction](../stack-2026-12-19/home-after.png)](../stack-2026-12-19/home-after.png) | [![A large plate with a rep counter](../one-more-rep/desktop.png)](../one-more-rep/desktop.png) | [![Full-width deadlift photograph and logger](home.png)](home.png) |
| The screenshot showed exactly what someone would install. | The plate gave people something to try. The rest of the site still felt much the same. | The opening sets up the lift. Scrolling shows how the app fits into the workout. Pro, Themes and Support each give the visitor a different task. |
| [Phone](../stack-2026-12-19/phone-after.png) | [Phone](../one-more-rep/phone.png) | [Phone](phone.png) |

The cost of the new opening is a later first look at the installed app. Ask a new visitor what the product does before they scroll. If they guess a gym or coaching service, make the product label more prominent or bring a real screen into the opening. Keep the screenshot-led version for products where the interface itself is the selling point.

## How to build the opening

1. **Choose the crop before writing the headline.** The loaded end of the bar fills the right side. The short headline sits low on the left. The bar connects the two. Start by placing the subject and two rectangles for copy and controls. Check the narrow crop while the layout is still cheap to change.
2. **Put contrast where the text lands.** Stack uses a grayscale photo at 115% contrast with separate black gradients from the left and bottom. The top right stays bright enough to read the plates. Keep the text in HTML so it can wrap, zoom and stay sharp.
3. **Use three distinct voices.** A heavy condensed face carries “Every set counts.” System sans carries the explanation. Small monospace labels carry units and previous results. The headline has slightly positive tracking and a tight 0.85 line height. Check the actual words in fallback fonts before reusing those values.
4. **Make color mean something.** The black canvas and warm white text stay familiar across pages. Mint (#72ead3) marks the log action and progress. Bronze (#efba80) identifies Pro. On Themes, the chosen palette takes over. Keep a text label and selection state alongside color.
5. **Complete one small action.** Start at 135 lb × 8. Add one rep, log it and show the recorded result immediately. Offer a 15-second example rest with Skip and Reset. The example stays in memory and clears on reload. A visitor can still download the app without trying it.

[Opening markup](https://github.com/gnielsen993/FitTrackerWebsite/blob/12d66cf7f04ab0b5b15bdbdcdb102351732ac721/index.html#L35-L60) · [Layout, type and image treatment](https://github.com/gnielsen993/FitTrackerWebsite/blob/12d66cf7f04ab0b5b15bdbdcdb102351732ac721/assets/styles.css#L257-L355) · [Set and timer logic](https://github.com/gnielsen993/FitTrackerWebsite/blob/12d66cf7f04ab0b5b15bdbdcdb102351732ac721/assets/session.js) · [Photo credits and license](../../assets/images/PROVENANCE.md)

## Give each page a job

| Follow a workout | Decide whether Pro helps |
| --- | --- |
| [![Plan, Lift and Rest with a pinned phone](tour.png)](tour.png) | [![Bronze Stack Pro heading and overhead lift](pro.png)](pro.png) |
| The phone holds its position as Plan, Lift and Rest pass beside it. Only the relevant screen changes. Below 801px wide or 650px high, direct controls take over. [Tour logic](https://github.com/gnielsen993/FitTrackerWebsite/blob/12d66cf7f04ab0b5b15bdbdcdb102351732ac721/assets/session.js#L83) · [Sticky layout](https://github.com/gnielsen993/FitTrackerWebsite/blob/12d66cf7f04ab0b5b15bdbdcdb102351732ac721/assets/styles.css#L394-L421) | The warm photograph and bronze type signal a change of section. Load a bar or jump to plans. Targets, Plates, Routine and Lock Screen share one preview area. [Pro markup](https://github.com/gnielsen993/FitTrackerWebsite/blob/12d66cf7f04ab0b5b15bdbdcdb102351732ac721/pro.html) · [Calculator and selector](https://github.com/gnielsen993/FitTrackerWebsite/blob/12d66cf7f04ab0b5b15bdbdcdb102351732ac721/assets/pro-preview.js) |
| **Choose a look** | **Find an answer** |
| [![Barbie selected with two neighboring previews](themes.png)](themes.png) | [![Search beside grouped questions](support.png)](support.png) |
| Show the selected phone at full size and leave both alternatives visible at the edges. A button or swipe changes the page palette, centered phone and free or paid label together. Keep screenshots authentic. [Theme behavior](https://github.com/gnielsen993/FitTrackerWebsite/blob/12d66cf7f04ab0b5b15bdbdcdb102351732ac721/assets/studio.js) | Search both the question and answer. Hide empty groups, show a count and keep contact details available. Native disclosures still open with scripts off. [Search logic](https://github.com/gnielsen993/FitTrackerWebsite/blob/12d66cf7f04ab0b5b15bdbdcdb102351732ac721/assets/support.js) · [Page structure](https://github.com/gnielsen993/FitTrackerWebsite/blob/12d66cf7f04ab0b5b15bdbdcdb102351732ac721/support.html#L35-L91) |

### A sticky layout bug worth testing everywhere

At the top, Support looked correct. Near the bottom, the search field covered the contact card by **182px** in Chrome. The sticky column could travel through both rows of the grid. A wrapper stretched to the FAQ row now bounds its travel. [See the fix](https://github.com/gnielsen993/FitTrackerWebsite/commit/12d66cf7f04ab0b5b15bdbdcdb102351732ac721).

On any page with a sticky sidebar, scroll all the way down. Then shorten the adjacent content to one result, zero results and back to all results. At every step the bottom of the sidebar must stay above the next full-width section. For Stack the regression check required at least 16px of clearance.

## Reference shelf

| Reference | What to study | Where it appears |
| --- | --- | --- |
| [Apple](https://www.apple.com/) and [Lauterstar](https://lauterstar.com/) | A compact navigation row that stays available | The sticky header keeps the original plate mark, small trademark and download action in reach. |
| [OpenAI](https://openai.com/) | Spacing and visual hierarchy between stories | Black space groups related content. A change of image, scale or alignment introduces the next task. |
| [HorizonX sliding tabs](https://horizonx.so/explore/animated-sliding-tabs) | A single moving selection indicator | The workout chapters and Pro tools use native buttons with pressed states and a CSS indicator. |
| [Kobra](https://kobra.systems/) | How a carousel hints at the next choice | The neighboring theme previews remain visible and selectable. |
| [beUI](https://beui.dev/) | Coordinating motion with a change of state | The page color and phone positions change together when a theme is selected. |

These are design references. Stack uses local HTML, CSS, JavaScript and system fonts. The product-specific decisions came from the workout itself. The [pinned source](https://github.com/gnielsen993/FitTrackerWebsite/tree/12d66cf7f04ab0b5b15bdbdcdb102351732ac721) preserves what shipped to Git even as reference sites change.

## Apply it to another site

Write the first row before picking a library. For example, a car-spotting app could use this brief.

| Decision | Stack | Car-spotting example |
| --- | --- | --- |
| Recognizable moment | Just finished a set | Just saw a car worth remembering |
| Image with space for text | Loaded bar in a gym | Parked car framed to leave quiet pavement for copy |
| One safe action | Change reps and log a sample set | Choose a paint color and preview a sample entry without posting |
| Three stages | Plan, Lift, Rest | Capture, Identify, Save |
| Evidence | Real logger and Lock Screen | Real identification review and saved collection |
| Failure to watch for | Looks like a gym membership | Looks like a car marketplace |

### Brief to paste into the next project

> Redesign [site] around the moment when [visitor] wants to [task]. Preserve [brand assets] and [primary action]. Show one reversible example of [product behavior] using sample data. Give each remaining page one clear job. Show how a chosen reference changes a specific interaction. Compare the opening and the completed action at the same phone and desktop sizes. Record what became easier, what moved farther away and what still needs a user test.

### Release checks

- [ ] Capture the same viewport, zoom, appearance and selection before and after. Check the narrowest crop and the longest heading.
- [ ] Use keyboard navigation, scroll to the footer, open and close a preview, change selections, then test with reduced motion and scripts off.
- [ ] Verify that prices, free features, image credits, contact details and download destinations remain accurate.
- [ ] Test on a real phone. Measure image transfer and loading on a slow connection. The two new JPEGs total about 1.06 MB on disk across separate pages.
- [ ] Check the deployed URL and response headers independently of the Git revision.

**Evidence at merge.** Chrome checks covered 11 pages from 320px to 1366px. The separate Support regression passed at six sizes from 375px to 1440px. The Safari bottom-of-page check and physical iPhone review remained open. The last host check found six headers missing or different from the repository policy. Git publication was confirmed. Live rollout and conversion improvement were unverified.
