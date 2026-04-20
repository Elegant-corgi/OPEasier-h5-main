# Repository Guidelines

## Project Structure & Module Organization
- Core app code is in `src/`.
- Page-level views live in `src/pages/` (for example `Home`, `Order`, `Alarm`, `Profile`).
- Reusable UI components are in `src/components/`; layout shells are in `src/layout/`.
- API clients and typed service modules are in `src/services/ops/`.
- Global state is managed in `src/store/` (Zustand).
- Routing is centralized in `src/router/index.tsx`.
- Static assets are in `src/assets/` and `public/`.
- API schema tooling and patches are under `config/` and `patch/`.

### Directory Deep Dive
- `src/assets/`: Static resources, imagery, and global styles (`global.less`).
- `src/hooks/`: Custom React hooks.
- `src/lib/`: Reusable internal libraries or third-party wrappers.
- `src/utils/`: Common helpers (e.g., storage, advanced logger).
- `config/` & `patch/`: Contains `openapi.json` and scripts for OpenAPI code generation (`patch-imports.ts`).
- Environment Variables: Defined in `.env.development`, `.env.production`. Client-exposed variables must use the `VITE_` prefix (e.g. `VITE_FEISHU_APP_ID`, `VITE_API_BASE_URL`).

## Build, Test, and Development Commands
- `pnpm install`: install dependencies (Node `>=18`, pnpm `>=8`; `.tool-versions` uses Node `22.12.0`).
- `pnpm dev`: start local Vite dev server on HTTPS `:5173`.
- `pnpm dev:feishu`: run dev server and expose it through `localtunnel` (`my-h5`).
- `pnpm build`: type-check (`tsc -b`) and produce production build in `dist/`.
- `pnpm preview`: preview the production build locally.
- `pnpm lint`: run ESLint across the repo.
- `pnpm openapi`: regenerate OpenAPI artifacts and apply import patches (runs `openapi:gen` and `openapi:patch`).
- `pnpm openapi:gen`: fetch remote swagger and generate `config/openapi.json`.
- `pnpm openapi:patch`: apply TypeScript patches to generated imports using `patch/patch-imports.ts`.
- `pnpm swagger2openapi`: underlying script to pull and convert swagger.json.

## Coding Style & Naming Conventions
- Language stack: TypeScript + React 18, Vite 7.
- Use 2-space indentation and double quotes, matching existing files.
- Prefer path alias imports via `@/` (configured in `vite.config.ts` and `tsconfig.app.json`).
- Components/pages use PascalCase names (`Order`, `TabLayout`); hooks use `useXxx` in `src/hooks/`; stores/services use camelCase file names with domain grouping.
- Follow `eslint.config.js` (TS + React Hooks + React Refresh). `any` is currently allowed, but avoid adding new `any` unless necessary.

## Testing Guidelines
- No automated test runner is currently configured (no Jest/Vitest/Playwright/Cypress setup in this repo).
- Before opening a PR, at minimum run `pnpm lint` and `pnpm build`.
- If you add tests, prefer Vitest + React Testing Library, colocated as `*.test.ts(x)` near source files.

## Commit & Pull Request Guidelines
- Follow the existing Conventional Commit style seen in history: `feat:`, `fix:`, `docs:`; optional scope is encouraged (for example `feat(order): ...`).
- Emoji prefixes are common (`✨ feat:`, `🐞 fix:`) and acceptable.
- Keep commits focused by feature or bug fix.
- PRs should include:
  - concise summary and changed modules,
  - linked task/issue,
  - screenshots or short recordings for UI changes,
  - verification notes (commands run, e.g. `pnpm lint`, `pnpm build`).

## Security & Configuration Tips
- Do not commit real secrets into `.env.*`.
- Validate proxy/API targets in `vite.config.ts` and environment variables before release.

## GEMINI Protocol Compliance
- **Quality First**: Adhere strictly to the `RULE[user_global]` definitions. Deliver solid, clean, completely implemented code (no TODOs/MVPs) with Chinese comments where necessary.
- **Tools Priority**: Use the best fitting offline/authorized MCP tools, preferring `run_command` via terminal and safe local modifications.
- **Analysis Driven**: Adopt `Sequential-Thinking` before big tasks and manage progress transparently.
- **Git Flow**: Make focused commits for atomic updates, following semantic commit styles (feat/fix/docs).
