# Social navigation release — 6 December 2026

The shared English and German portfolio shell now uses Facebook-inspired neutral surfaces, compact cards, flat navigation icons and a persistent top navigation with four separate categories: Profile, Engineering, Resources and Connect. All existing content and destinations remain available.

## Verification

- 65 Playwright tests passed, including keyboard navigation, exclusive dropdowns, active destinations, expanded mobile navigation and outside-click dismissal.
- Build, ESLint, Astro checks and build validation passed: 126 HTML artifacts and 88 checked source files without diagnostics.
- 744 responsive route checks passed at six widths from 360 to 1440 pixels; 248 screenshots are available in [the gallery](social-navigation-2026-12-06/screenshots/index.html).
- Production release of source commit `9dbcbd180559333e9b34a24ac741582487ce9bf3` succeeded: [CI run 47648981503](https://github.com/gokul-227/My_Portfolio/actions/runs/47648981503).
- All 126 published HTML pages returned HTTP 200 and matched the local build byte for byte. The deployment verifier also passed.
- Fresh production browser checks passed on English and German at 390px and 1440px: four exclusive dropdowns, panels within the viewport, working architecture navigation and active category state.
- The legacy Hosting homepage hash remains unchanged.

Live site: https://gokul-raja.com

Logs and responsive evidence: [release evidence](social-navigation-2026-12-06/).
