# Frontend architecture

Keep Astro static generation and existing locale/search/CSP postprocessors. Layout owns the top header, main landmark and compact footer. No sidebar component is mounted. SocialProfileHeader owns only the cover/profile header on home. Existing category data remains the single source for the top navigation.

The final section in social-app.css defines shared workspace geometry, neutral page headers, compact profile and single-column content flow. Specialized catalogue, diagram, form and print behavior stays with existing templates. Old rail components are retained unmounted for recoverability; no unused rail script is shipped through Layout.

Project detail keeps its section disclosure above the article at all widths, with the redundant desktop sidebar index removed. Product, article and career indexes are moved above content. Supplemental asides are rendered below main content, never as navigation columns.

No new framework, UI library, font source or backend dependency.
