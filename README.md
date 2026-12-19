# Stack website

Static marketing website for Stack - Gym Tracker, built with HTML, CSS and small vanilla JavaScript files. No build step or runtime dependencies.

See [Website improvement](WEBSITE-IMPROVEMENT.md) for design references, before and after screenshots, measurements and open release checks.

## Run locally

```sh
python3 -m http.server 8110 --bind 127.0.0.1
```

Open http://127.0.0.1:8110/. Publication remains separate from local preview. See RELEASE-2.0.md for pending release and policy decisions.

## Content

- index.html: product overview, interactive workout demo, theme picker and common questions.
- pro.html: paid benefits and monthly, yearly and lifetime access.
- designkit.html: Themes, with the original URL preserved.
- about.html, support.html and press.html: product information, help and assets.
- privacy.html and terms.html: data and purchase disclosures.
- updates.html: historical releases.

## Shared values

assets/config.js supplies current app metadata and updates data-cfg links at runtime. HTML also includes complete links and readable text for visitors without JavaScript and for crawlers. Keep fallback values synchronized when config changes. All styling lives in assets/styles.css. Colors and repeated dimensions use CSS variables.

Images have provenance in assets/images/PROVENANCE.md and provenance.json. Screenshots are native captures with unchanged pixels and proportions. Product source of truth: FitnessTracker/Docs/AppStoreListing.md and the app's actual behavior.

## Checks

Exercise downloads, theme controls, FAQ disclosure, keyboard focus and internal links. Check all pages at 375px and desktop widths, in light and dark. Keep search descriptions, visible copy, JSON-LD, llms.txt and sitemap consistent. Follow STYLE.md.

Enable the sitemap hook in each checkout with `git config core.hooksPath .githooks`. It reads staged HTML and updates the dates of changed pages. CI checks every indexed page against its last commit. Run `python3 scripts/sitemap.py` locally for the same check.

## Public deployment directory

Run `python3 scripts/prepare-public.py /path/to/new-release/web` in a clean checkout. The destination must be new. The command copies the public pages, icons, assets and Apache configuration. Repository notes, image provenance, hooks and scripts stay in the source checkout.

In Plesk, confirm the document root for **stack.lauterstar.com**, back up its current deployment, and configure that subdomain to serve the prepared directory. Enable HTTPS redirection at the host. Apache needs mod_headers and permission to read the supplied .htaccess. If nginx serves static files directly, configure equivalent headers there. Verify the live homepage, icons, preview and a missing nested URL, including response headers. Keep the previous release available for rollback.

HTML, CSS and JavaScript revalidate before reuse. Bump the shared asset version on every referencing page when a script or stylesheet changes. Icons and screenshots use a one-day cache.

### HTTPS headers on nginx

Run `sh scripts/check-headers.sh` before and after a release. It compares the homepage GET with the exact values in `deploy/stack-https.conf`. Review differences, including stricter host policies.

If nginx serves the files directly, have the host administrator save the active configuration and check for existing or inherited headers first. Apply the snippet only to Stack's HTTPS server, with HTTP redirected to HTTPS. Use one source for each header. Check any location blocks that set their own headers. Keep Apache's file for Apache deployments. Test the configuration before reload. Verify the homepage, error page, theme picker and Pro demo before enabling long-lived HSTS. Restore the saved configuration on failure. Browsers can retain HSTS after rollback, so keep HTTPS available.
