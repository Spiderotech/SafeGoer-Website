# SafeGoer-Website file reference

Repository: [SafeGoer-Website](https://github.com/Spiderotech/SafeGoer-Website).

Paths are relative to this repository. This inventory includes application files, configuration, native resources, and existing uncommitted files inspected on 28 December 2026. Dependencies, build outputs, Git internals, editor state, and documentation files are excluded. Individual assets are listed for discoverability; they are not independent features.

## Directory responsibilities

`src/components/pages` owns routed pages; `layout` owns site navigation; `sections` owns homepage blocks; `ui` owns shared primitives. `src/data` supplies bundled content, `src/lib` supplies browser utilities, and `src/assets`/`public` supply visuals. Root configuration controls Vite, TypeScript and ESLint.

## Application and configuration files

| File | Responsibility |
| --- | --- |
| [.gitignore](../.gitignore) | Git ignore or file attribute rules. |
| [README.md](../README.md) | Repository overview, documentation links and development instructions. |
| [eslint.config.js](../eslint.config.js) | Website ESLint configuration. |
| [index.html](../index.html) | Vite HTML shell and initial document metadata. |
| [package-lock.json](../package-lock.json) | Exact npm dependency resolution. |
| [package.json](../package.json) | Website scripts and declared dependencies. |
| [src/App.tsx](../src/App.tsx) | Path lookup, homepage composition, page selection, navigation listeners, and per-page SEO. |
| [src/components/layout/Footer.tsx](../src/components/layout/Footer.tsx) | Footer navigation, legal links, report/support email links. |
| [src/components/layout/Navbar.tsx](../src/components/layout/Navbar.tsx) | Desktop navigation and stateful mobile navigation menu. |
| [src/components/pages/InfoPage.tsx](../src/components/pages/InfoPage.tsx) | Public legal/deletion documents, blog index, blog record type, and blog cards. |
| [src/components/pages/WebViewLegalPage.tsx](../src/components/pages/WebViewLegalPage.tsx) | Standalone mobile-friendly privacy and terms documents. |
| [src/components/sections/BlueprintSection.tsx](../src/components/sections/BlueprintSection.tsx) | Generic section renderer; current blueprint entries are filtered out by App. |
| [src/components/sections/DownloadSection.tsx](../src/components/sections/DownloadSection.tsx) | Final download section; store badges lack destination handlers. |
| [src/components/sections/FAQSection.tsx](../src/components/sections/FAQSection.tsx) | Stateful question/answer accordion and support link. |
| [src/components/sections/FeaturesSection.tsx](../src/components/sections/FeaturesSection.tsx) | Product feature cards and illustrative scanner UI. |
| [src/components/sections/HeroSection.tsx](../src/components/sections/HeroSection.tsx) | Headline, calls to action, product illustration, and authored trust/statistics content. |
| [src/components/sections/HowItWorksSection.tsx](../src/components/sections/HowItWorksSection.tsx) | Illustrated product workflow; no backend requests. |
| [src/components/sections/ProblemSection.tsx](../src/components/sections/ProblemSection.tsx) | Scam-problem explanation and authored risk cards. |
| [src/components/sections/SafetyScoreSection.tsx](../src/components/sections/SafetyScoreSection.tsx) | Example score/risk visualization. |
| [src/components/sections/ScamCategoriesSection.tsx](../src/components/sections/ScamCategoriesSection.tsx) | Website scam-library/category presentation. |
| [src/components/sections/TechnologyEngineSection.tsx](../src/components/sections/TechnologyEngineSection.tsx) | Authored explanation of detection signals and technology. |
| [src/components/ui/Button.tsx](../src/components/ui/Button.tsx) | Reusable styled button/link primitive. |
| [src/components/ui/Container.tsx](../src/components/ui/Container.tsx) | Reusable content width and horizontal spacing wrapper. |
| [src/components/ui/SectionHeader.tsx](../src/components/ui/SectionHeader.tsx) | Reusable section heading and introduction presentation. |
| [src/data/safegoer_100_blog_dataset.json](../src/data/safegoer_100_blog_dataset.json) | 100 bundled blog records; cards render metadata/excerpts, not full article pages. |
| [src/data/siteContent.ts](../src/data/siteContent.ts) | Navigation entries, authored statistics, reusable content, FAQ and blueprint data. |
| [src/index.css](../src/index.css) | Tailwind import, global styles, theme styling, and remote Inter font import. |
| [src/lib/animations.ts](../src/lib/animations.ts) | Shared Framer Motion animation variants. |
| [src/lib/cn.ts](../src/lib/cn.ts) | Small conditional class-name composition helper. |
| [src/lib/navigation.ts](../src/lib/navigation.ts) | History API navigation, custom event dispatch, hash scrolling, internal link handler. |
| [src/lib/seo.ts](../src/lib/seo.ts) | Browser title, canonical, metadata, and JSON-LD upserts. |
| [src/main.tsx](../src/main.tsx) | Browser entry point; mounts the React application and imports global CSS. |
| [src/types/assets.d.ts](../src/types/assets.d.ts) | Type declarations for imported assets. |
| [tsconfig.app.json](../tsconfig.app.json) | TypeScript compiler/project configuration. |
| [tsconfig.json](../tsconfig.json) | TypeScript compiler/project configuration. |
| [tsconfig.node.json](../tsconfig.node.json) | TypeScript compiler/project configuration. |
| [vite.config.ts](../vite.config.ts) | React and Tailwind Vite plugins. |

## Assets and native resources

| File | Responsibility |
| --- | --- |
| [public/safegoer-logo.png](../public/safegoer-logo.png) | Public logo referenced by SEO/social metadata. |
| [src/assets/Adobe Express - file.png](../src/assets/Adobe%20Express%20-%20file.png) | Bundled image, brand logo, or visual resource. |
| [src/assets/logo1.png](../src/assets/logo1.png) | Bundled image, brand logo, or visual resource. |

## Documentation files

See [implementation guide](README.md) for the functional reference. This inventory is a snapshot; update it when adding, renaming, or removing files.
