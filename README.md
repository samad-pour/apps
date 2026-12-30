# Apps

Static, dependency-free app directory and smart links for GitHub Pages.

## Setup
1. Edit `apps.js`: replace null store URLs with actual HTTPS URLs on apps.apple.com and play.google.com. Entries with missing URLs show disabled buttons rather than broken links. Review descriptions and remove unpublished apps if desired.
2. Optionally place your real app icons in `assets/` and set each entry's `icon` field. The initial letter/symbol icons are placeholders. Store buttons are text, not official badge artwork.
3. Open index.html locally, or run `python -m http.server 8000` and visit http://localhost:8000.
4. Create a public GitHub repository named Apps, upload the contents of this folder to its root, and enable Settings → Pages → Deploy from a branch → main → / (root).

## URLs
Assuming repository Apps under samad-pour:
- Home: https://samad-pour.github.io/Apps/
- Smart redirect: https://samad-pour.github.io/Apps/?app=werger
- Landing page: https://samad-pour.github.io/Apps/?app=werger&redirect=false
- Force iOS: https://samad-pour.github.io/Apps/?app=werger&os=ios
- Force Android: https://samad-pour.github.io/Apps/?app=werger&os=android
- Campaign label: https://samad-pour.github.io/Apps/?app=werger&ref=instagram (accepted but not tracked; no analytics included)

App IDs: werger, outfitai, pokerodds, henbaneborine. IDs are case-insensitive. Repository path is case-sensitive. Home cards open landing pages; Get app triggers automatic device detection. Desktop and missing store URLs fall back to the landing page. In-app browsers can interfere with redirects; test on real iOS and Android devices before promoting. No backend, cookies, tracking or dependencies. GitHub Pages must be enabled by you.
