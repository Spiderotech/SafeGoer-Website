# SafeGoer Website

Premium SaaS landing page foundation for SafeGoer.

## Documentation

- GitHub: [Spiderotech/SafeGoer-Website](https://github.com/Spiderotech/SafeGoer-Website)
- [Detailed website functionality, sections, pages, routing, and SEO](docs/README.md)
- [Codebase and file reference](docs/file-reference.md)
- [Combined project handbook](../docs/README.md) (requires the sibling workspace layout)

Run `npm ci` before the scripts below. The current website includes the homepage,
blog cards, public legal/deletion information, and standalone legal pages used by
the mobile app. Product scanner visuals are illustrative; store badges currently
have no destination links.

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Project Structure

```text
src/
  assets/              Static images and generated visual assets
  components/
    layout/            Navbar, footer, page-level layout pieces
    sections/          Hero, stats, feature, technology, library, FAQ, download
    ui/                Reusable UI primitives
  data/                Navigation, stats, FAQ, and section content
  lib/                 Animation presets and small utilities
  types/               Shared TypeScript types
```

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run preview
```
