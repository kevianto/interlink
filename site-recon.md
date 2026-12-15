# InterLink homepage recreation notes

Source reviewed: [p2pinterlinklabs.com](https://www.p2pinterlinklabs.com/), homepage as publicly rendered on 13 December 2026.

## What I could inspect

The public page viewer exposes the homepage's rendered text, navigation, and content order. The workspace cannot resolve the site host from the shell (DNS failure), and the page viewer does not expose the server's original source bundle. So this is a visual/content reconnaissance, not a copy of the original HTML, CSS, or JavaScript. I did not retrieve or reproduce private source, and no original stylesheet or script files are available locally.

## Homepage structure

1. **Header/navigation:** brand/home, grouped Ecosystem links (app, wallet, chain, virtual card, gift cards), Blog, Community, Resource, and an Activate Marketplace action.
2. **Hero:** headline “#1 Free Digital Asset Mining Platform,” a marketplace CTA, and a token transfer panel. The panel has token/network selectors, a destination address, balance, amount input, Max, and Transfer controls.
3. **Institutional credibility:** trust logos and Google for Startups, NYSE, payment card, and NIST callouts, followed by headline metrics (countries, users, volume, uptime) and NIST benchmark stats.
4. **Product showcase:** three large feature blocks for InterLink App, ITLX Wallet, and InterLink Chain. Each combines artwork, headline, body copy, feature labels, and links; some include a demo action.
5. **Latest releases:** three article cards and a “See more” link.
6. **Newsletter:** email field and Subscribe action.
7. **Footer:** blockchain artwork/tagline, company/resource links, US address, and copyright.

Source page: [homepage](https://www.p2pinterlinklabs.com/).

## Local assets mapped to the page

| Local file | Likely use |
| --- | --- |
| `logo.png` | Header or footer brand mark |
| `hero-desktop.webm`, `hero-mobile.webm` | Responsive hero background/video |
| `mining-app.png` | InterLink App product block |
| `wallet-app.png` | Wallet product block |
| `blockchain-3d.png` | Chain/product or footer illustration |
| `google-award.png` | Google for Startups proof point |
| `visa-mastercard.png` | Payment card proof point |
| `Amazon_Web_Services_Logo.svg`, `Google_2015_logo.svg` | Trust/institution logo row |
| `blog-nyse.png`, `blog-google.png`, `blog-nist.png` | Latest-release article cards |

The page viewer also reports a NYSE wordmark and NIST text mark; there are no obvious dedicated local assets for those. The asset directory looks intentionally curated for the homepage and is a strong starting point.

## Recreation feedback

- Build the page in the same broad order above. A dark, high-contrast canvas with restrained bright accents, wide section spacing, rounded panels/cards, and large display type should work well with the 3D art and video. Confirm exact colors, typeface, and spacing against a live screenshot before tuning.
- Treat the hero video as a responsive background: use `hero-desktop.webm` on wide screens and `hero-mobile.webm` at a narrow breakpoint, with a poster/fallback image, muted autoplay, looping, and `playsinline`. Add a dark overlay so the title and transfer panel remain legible.
- The token transfer panel is the main interactive focal point. Recreate its visual states (selected network/token, input, Max, disabled/enabled Transfer, and feedback) even if the initial build uses mock data. Don't imply a real transaction unless it is connected to a wallet/backend.
- Use a consistent centered content width, then alternate image/text alignment for the three product blocks. The supplied product art can carry most of the visual weight; avoid shrinking it into small thumbnails.
- Give the trust metrics and logo strip their own clear hierarchy. Keep metrics readable and avoid presenting placeholder/zero values as real statistics.
- Make mobile behavior intentional: stack the hero controls, reduce video crop/height, stack product blocks, and collapse grouped navigation behind a menu. Check text contrast over video and large tap targets.
- The newsletter and navigation links need actual destinations/behavior in a finished recreation; otherwise style them as inactive demo controls rather than implying they submit or navigate.

## To get the original static files locally

From a machine with normal DNS/network access, open the page in browser developer tools, inspect **Network** with cache disabled, reload, and save the document plus loaded CSS/JS resources (or use the browser's “Save page” option). Hashed bundle filenames and runtime-generated markup may need browser inspection. This workspace's shell currently cannot resolve the host, so I could not perform that download here.
