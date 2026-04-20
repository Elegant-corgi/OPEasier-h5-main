# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React H5 mobile web application for operations management (OPEasier-h5). It supports Feishu (飞书) and DingTalk (钉钉) integration for SSO authentication.

## Common Commands

```bash
# Install dependencies
pnpm install

# Start development server (HTTPS on port 5173)
pnpm dev

# Build for production
pnpm build

# Run linter
pnpm lint

# Preview production build
pnpm preview

# Generate API services from OpenAPI spec
pnpm openapi
```

## Architecture

### Tech Stack
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Libraries**: antd-mobile (mobile), antd (desktop components)
- **State Management**: Zustand with persist middleware
- **Routing**: React Router v6 with HashRouter
- **HTTP Client**: Axios with custom interceptors
- **CSS**: Less with postcss-px-to-viewport for responsive units
- **Keep-Alive**: react-activation for page state preservation

### Project Structure

```
src/
├── App.tsx              # Root component, handles auto-login flow
├── main.tsx             # Entry point, wraps app with HashRouter and AliveScope
├── router/index.tsx     # Route definitions
├── layout/TabLayout/    # Mobile bottom tab navigation layout
├── pages/               # Page components (Home, Order, Alarm, Profile, etc.)
├── components/          # Reusable components
├── services/ops/        # Auto-generated API services and types from OpenAPI
├── store/               # Zustand stores (userStore, alarmStore, orderStore)
├── utils/
│   ├── request.ts       # Axios instance with auth/error interceptors
│   ├── auth.ts          # Platform-specific auth entry point
│   ├── feishu.ts        # Feishu JSSDK auth integration
│   ├── ding.ts          # DingTalk JSSDK auth integration
│   ├── env.ts           # Environment detection (feishu/dingtalk/h5)
│   └── constants.ts     # App-wide constants
├── hooks/               # Custom React hooks
└── lib/logger.ts        # Logging utility
```

### Key Patterns

**Authentication Flow** (`App.tsx`):
1. Detects platform environment (Feishu/DingTalk/H5 browser)
2. Obtains auth code from platform JSSDK
3. Calls backend login API with auth code
4. Stores user info in Zustand (persisted to localStorage)

**API Layer** (`src/services/ops/`):
- Auto-generated from OpenAPI spec via `pnpm openapi`
- `typings.d.ts` contains all TypeScript type definitions
- Each module exports typed API functions using the request wrapper

**HTTP Requests** (`src/utils/request.ts`):
- Base URL: `/i/` (proxied in dev via Vite)
- Dynamic prefix: Adds `/{platform}/api/v1` based on detected platform
- Auto-injects: `Authorization` header (Bearer token), `X-Dc-Id` header
- Handles 401 auto-retry with re-authentication

**Multi-Platform Support**:
- Platform stored in URL param `?platform=xxx` or localStorage
- Default platform: `zpzw` (see `src/utils/constants.ts`)

### Environment Variables (`.env.development`)
- `VITE_FEISHU_APP_ID`: Feishu application ID
- `VITE_API_BASE_URL`: Backend API URL for development

### API Generation
The `pnpm openapi` command:
1. Fetches Swagger spec from backend
2. Converts to OpenAPI JSON (`config/openapi.json`)
3. Generates typed services in `src/services/ops/`
4. Patches import statements via `patch/patch-imports.ts`

## Notes

- Uses HashRouter for routing (not BrowserRouter)
- Dev server runs with HTTPS (mkcert plugin)
- Page state preserved via react-activation's `<AliveScope>`
