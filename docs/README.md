# SafeGoer website implementation

Repository: [Spiderotech/SafeGoer-Website](https://github.com/Spiderotech/SafeGoer-Website).

This is a React/TypeScript single-page product website built with Vite, Tailwind CSS, Framer Motion, and Lucide icons. It renders bundled content; no scam-analysis API client, account system, CMS, or database is integrated in the inspected website source.

## Start and build

Run `npm ci`, then `npm run dev` from the website repository. Use `npm run lint` for linting and `npm run build` for TypeScript checking plus a production build in `dist/`. Use `npm run preview` to inspect that build. See the [combined setup guide](../../docs/03-setup-and-operations.md) when both repositories are checked out together.

## Entry points and composition

`index.html` supplies the document shell, `src/main.tsx` mounts React and imports global styles, and `src/App.tsx` chooses pages and composes the homepage. Shared `Navbar` and `Footer` wrap normal pages. The standalone WebView legal page bypasses that layout and renders a simple white document suitable for embedding in the mobile app.

The homepage renders Hero, Problem, How It Works, Features, Technology Engine, Safety Score, Scam Categories, FAQ, and Download in that order. It also contains a generic blueprint mapping, but all five current blueprint IDs are filtered out, so the current blueprint data produces no extra sections.

## Homepage section reference

| File in `src/components/sections/` | Functionality and content |
| --- | --- |
| `HeroSection.tsx` | Product headline, trust/statistics content, download/demo links, animated product and scan-result illustrations; section ID `hero` |
| `ProblemSection.tsx` | Explains scam risks and user problems with authored cards; ID `problem` |
| `HowItWorksSection.tsx` | Visual explanation of submitting content and receiving guidance; ID `how-it-works`; no real analysis request |
| `FeaturesSection.tsx` | Presents supported product check formats and example scanner UI; ID `features` |
| `TechnologyEngineSection.tsx` | Explains proposed or marketed detection signals through illustrations; ID `technology`; contains no detection engine |
| `SafetyScoreSection.tsx` | Illustrates score/risk presentation; ID `safety-score`; values are authored examples |
| `ScamCategoriesSection.tsx` | Visual scam-awareness category/library section; ID `library`; separate from mobile's guide dataset |
| `FAQSection.tsx` | Expandable answers controlled by `openIndex`; opens one answer, or collapses it by selecting it again; support email link; ID `faq` |
| `DownloadSection.tsx` | Final conversion message, app-store badge buttons, and trust notes; ID `download`; badge destinations remain unwired |
| `BlueprintSection.tsx` | Reusable generic section renderer for `sectionBlueprints`; currently excluded by the composition filter |

Section content is frequently declared inside each component. `siteContent.ts` supplies navigation and reusable content, but its FAQ/blueprint arrays should not be assumed to be the rendered source for every dedicated section. Edit the actual component that consumes the copy.

## Pages and routes

| URL | Component and behavior |
| --- | --- |
| `/` | Homepage with shared navbar/footer |
| `/privacy-policy` | `InfoPage`, `kind="privacy"`; styled privacy document |
| `/terms-and-conditions` | `InfoPage`, `kind="terms"`; styled terms document |
| `/delete-data` | `InfoPage`, `kind="deleteData"`; instructions to contact support for deletion |
| `/blog` | `InfoPage`, `kind="blog"`; cards from bundled blog JSON |
| `/webview/privacy-policy` | `WebViewLegalPage`, `kind="privacy"`; mobile-friendly document |
| `/webview/terms-and-conditions` | `WebViewLegalPage`, `kind="terms"`; mobile-friendly document |
| Other pathnames | Fall back to the homepage; no dedicated not-found state |

`App.tsx` uses pathname lookup tables and browser events rather than React Router. Route matching is exact; trailing slashes are not normalized. Deployment must serve the SPA shell for these URLs, including direct requests from mobile WebViews.

## `InfoPage.tsx` in detail

`PageKind` represents privacy, terms, deleteData, and blog. The local `pages` object provides each page's heading, description, icon, and document sections. `InfoPage` supplies a Back to Home link and switches between `DocumentPage` and `BlogIndex`.

`DocumentPage` maps the selected page's sections into articles and displays an authored July 2026 update label. The deletion page gives support instructions and a stated 30-day eligible-data deletion timeline. It has no submission form or deletion API. Legal text describes policy intent; this frontend cannot verify server enforcement.

`BlogIndex` imports `src/data/safegoer_100_blog_dataset.json`, casts it to `BlogPost[]`, and maps every record to a `BlogCard`. The dataset has 100 records. Fields are `id`, `slug`, `title`, `excerpt`, `category`, `riskLevel`, `readTime`, `author`, `publishDate`, `featured`, `tags`, and `content`.

Cards display a category initial, risk badge, category, reading time, publication date, title, excerpt, up to three tags in the default rendering, and author. The `slug` is used as a React key. There is no card link, full-article route, pagination, category filter, search, or rendered full `content` field. The card accepts a `featured` prop, but the current index does not pass it or select featured posts separately. Casting the JSON is compile-time typing, not runtime validation.

## Layout and reusable UI

`Navbar.tsx` renders desktop navigation and a collapsible mobile menu. Links use `navItems` from `siteContent.ts` and the shared internal-navigation handler. `Footer.tsx` supplies section/legal links and report/support `mailto:` links. These open an email client rather than sending messages through the website.

`Container.tsx` centralizes width and horizontal spacing, `SectionHeader.tsx` provides consistent section introductions, and `Button.tsx` provides reusable actions/links. `cn.ts` joins optional class names; it is a small utility, not a full CSS conflict resolver. `animations.ts` supplies shared motion presets. `index.css` defines Tailwind/global styling and loads the Inter font from Google Fonts.

## Navigation and SEO

`navigateTo()` calls `history.pushState()` and dispatches `safegoer:navigate`. `handleInternalNavigation()` leaves external/email/telephone links to the browser, intercepts local links, and resolves hashes to smooth scrolling. `App` listens to both that event and `popstate`, so browser back/forward updates the rendered page. Initial hashes are consumed and removed from the URL before scrolling. Missing target IDs result in no scroll; the hero's `#demo` target has no matching section in the inspected source.

`seo.ts` updates title, description, canonical URL, robots, Open Graph, Twitter metadata, and a JSON-LD script. Absolute URLs derive from `window.location.origin`. The blog page uses `Blog` structured data; normal pages use `WebSite`. WebView pages set `noindex, follow`. Metadata changes happen after JavaScript runs; no SSR, prerendering, sitemap, or robots file is supplied in the inspected project.

## Content changes and extension

To add a normal page, add a `PageKind`, content in `InfoPage`, a path mapping and SEO entry in `App`, and an appropriate layout link. To add an article detail view, implement explicit routing and link behavior; the existing slug fields do not create pages automatically. To wire store downloads, provide actual destinations in `DownloadSection` and test keyboard/mobile behavior.

To change legal content, update both `InfoPage.tsx` and `WebViewLegalPage.tsx`, then check both public and embedded routes. The app uses the WebView versions. To change homepage content or visuals, edit the dedicated section and keep anchor IDs consistent with navigation.

See [file reference](file-reference.md) for the complete tracked application/configuration file map. No runtime code was changed as part of documentation setup.
