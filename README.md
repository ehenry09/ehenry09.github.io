# Personal Website - Elliot Henry

A modern, responsive personal website built with Next.js, TypeScript, and Tailwind CSS.

The site uses Next.js 16 and React 19 and is published as static files on GitHub Pages.

## Getting Started

### Prerequisites

- Node.js 24 LTS with npm. To manage Node versions with nvm, follow the [nvm installation instructions](https://github.com/nvm-sh/nvm#installing-and-updating) and open a new terminal before running the setup commands.

### Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/ehenry09/ehenry09.github.io.git
   cd ehenry09.github.io
   ```

2. If you use nvm, run `nvm install` from the repository root to activate Node.js 24 from `.nvmrc`. It installs Node.js if needed. Then install dependencies.
   ```bash
   npm ci
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
```

### Testing Production Build Locally

Lint the source, build the site, and serve the static files in `out/`.

```bash
npm run lint && npm run build && npm run start
```

Open [http://localhost:3000](http://localhost:3000) to preview the export.

To run the same browser checks as GitHub Actions, build the site, install Chromium for Playwright, and run the tests.

```bash
npm run build
npx playwright install chromium
npm test
```

## Deployment

This site is configured for deployment to GitHub Pages. The deployment is automated through GitHub Actions.

1. Push your changes to the `master` branch.
2. GitHub Actions lints and builds the site, then deploys the `out/` directory.
3. The site is available at [blog.elliothenry.com](https://blog.elliothenry.com).

## Blog System

The blog supports search across post titles and content, tag filtering, and Markdown with styled code blocks.

To publish a post, add an entry in [`src/lib/posts.ts`](src/lib/posts.ts) with a unique slug, title, date in `YYYY-MM-DD` format, and tags. Start Markdown paragraphs and headings at the left margin of the template literal. The build exports the post at `/blog/<slug>/`.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
