# Workspace design system

Facebook-inspired behavior: fixed white top bar, broad grey canvas, white cards, prominent cover photo area, overlapping circular portrait, top category navigation and evidence cards. Retain the Gokul Raja identity. No Meta branding or invented social signals.

Use existing locally served Inter, blue primary actions, neutral light/dark tokens and 8px card corners. Body 15px, metadata 12–13px, page titles 28–32px, 44px minimum navigation targets. Keep professional blue dark enough for readable button text. Surfaces and borders must inherit theme variables.

Cover is a custom CSS/SVG engineering motif; the portrait remains the real existing photo. Desktop profile shows name, professional architecture identity, specialties, location and two immediate actions. Deeper evidence lives in linked cards. Mobile stacks the profile deliberately, with horizontal section tabs and no document-level overflow. All motion respects reduced-motion preference.

The later top-only navigation direction overrides the original rail proposal. Use a centered 1120px content canvas, no left/right global rails, no footer menu and no repeated home profile tab bar.
