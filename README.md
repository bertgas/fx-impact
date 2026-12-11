# FX headwind P&L impact

Scale-free calculator for the FX headwind impact on gross margin, EBIT margin, NI margin, and gross profit, EBIT and EPS growth.

Live: https://bertgas.github.io/fx-impact/

Static single-page app (no build step). Installable as a home-screen app (PWA) on iPhone: open in Safari, Share, Add to Home Screen.

## Releasing
Bump the version in BOTH `index.html` (`APP_VERSION`) and `version.json` on every change, then push to `main` and `gh-pages` (Pages serves `gh-pages`). Installed apps compare the two and show an Update button.
