# Framerly

Web application for batch framing event photography with automatic centering and manual adjustments.

## Getting Started

### Prerequisites

- Node.js `^20.19.0` or `>=22.12.0` (required by Vite 7; CI runs Node 24)
- npm

### Installation

```bash
npm install
```

### Development

Start the local Vite development server:

```bash
npm run dev
```

### Verification

```bash
npm test            # Run Vitest unit & integration tests
npm run test:watch  # Run tests in watch mode
npm run typecheck   # Typecheck TypeScript files
npm run check:guards # Typography and domain-language guards (CI runs these too)
npm run test:e2e    # Playwright browser tests against the built app (Chromium)
```

Contributor workflow, domain language, and JSDoc rules are in
[CONTRIBUTING.md](CONTRIBUTING.md). Enable the local pre-commit guard once per
clone with `git config core.hooksPath githooks`.

### Production Build

```bash
npm run build       # Typecheck and bundle with Vite
npm run preview     # Preview production build locally
```
