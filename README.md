# REKT Frontend v2.0

**Mono-repo architecture** for Web (Next.js) + Mobile (React Native) with shared packages.

Based on v0.app generation + best practices from legacy codebase.

---

## 🏗️ Architecture

```
rekt-frontend-v2/
├── apps/
│   ├── web/              # Next.js 16 App Router (v0.app base)
│   │   ├── app/          # App Router pages
│   │   ├── components/   # Web-specific components
│   │   └── public/       # Static assets
│   └── mobile/           # React Native (coming soon)
│       ├── src/
│       └── app.json
├── packages/
│   ├── ui/               # Shared UI components (Radix UI + shadcn/ui)
│   │   ├── src/
│   │   │   ├── components/  # QuadrantZone, TacticalDashboard, etc.
│   │   │   └── lib/         # cn() utility
│   │   └── package.json
│   ├── core/             # Business logic & state management
│   │   ├── src/
│   │   │   └── stores/      # Zustand stores (poolStore, etc.)
│   │   └── package.json
│   ├── api/              # API clients (REST + gRPC + WebSocket)
│   │   ├── src/
│   │   │   └── services/    # poolService, etc.
│   │   └── package.json
│   └── types/            # Shared TypeScript types
│       ├── src/
│       │   └── index.ts     # Pool, League, PoolStatus, etc.
│       └── package.json
├── pnpm-workspace.yaml   # pnpm workspaces config
├── turbo.json            # Turborepo config
└── package.json          # Root package with scripts
```

---

## 📦 Packages

### `@rekt/types`
Shared TypeScript types for all apps.

**Exports:**
- `Pool`, `PoolStatus`, `League`, `Token`
- `QuadrantKey`, `QuadrantConfig`, `ExpandedState`
- `ApiResponse<T>`, `PaginatedResponse<T>`
- `WSEvent<T>`, `WSEventType`

### `@rekt/ui`
Reusable UI components (Web + Mobile compatible where possible).

**Tech stack:**
- Radix UI primitives (@radix-ui/react-*)
- shadcn/ui styling conventions
- Tailwind CSS + CVA (class-variance-authority)

**Components:**
- `QuadrantZone` - Treemap algorithm for expandable quadrants
- More components to migrate from legacy...

### `@rekt/core`
Business logic and state management.

**Tech stack:**
- Zustand 5.x for state management
- Platform-agnostic (no DOM/React Native deps)

**Stores:**
- `usePoolStore` - Pools data + filters + selection
- More stores to migrate...

### `@rekt/api`
API clients for backend communication.

**Tech stack:**
- Fetch API (REST)
- @improbable-eng/grpc-web (gRPC)
- WebSocket (real-time updates)

**Services:**
- `poolService` - Fetch pools, subscribe to updates
- More services to migrate...

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 20
- pnpm >= 9 (install: `npm install -g pnpm`)

### Installation
```bash
cd rekt-frontend-v2
pnpm install
```

### Development
```bash
# Run all apps in dev mode
pnpm dev

# Run web only
pnpm dev:web

# Run mobile only (when available)
pnpm dev:mobile
```

### Build
```bash
# Build all apps
pnpm build

# Build web only
pnpm build:web
```

### Lint & Type Check
```bash
pnpm lint
pnpm type-check
```

---

## 🔄 Migration Status

### ✅ Phase 1: Foundation (DONE)
- [x] Mono-repo structure
- [x] v0.app base copied to apps/web
- [x] pnpm workspaces + Turborepo
- [x] @rekt/types package
- [x] @rekt/ui package (QuadrantZone)
- [x] @rekt/core package (poolStore)
- [x] @rekt/api package (poolService)

### 🚧 Phase 2: Web App (IN PROGRESS)
- [ ] Configure apps/web to use local packages
- [ ] Implement TacticalDashboard page
- [ ] Setup Next.js App Router structure
- [ ] Migrate all pages from legacy
- [ ] Implement real API integration
- [ ] Add theme system (dark/light)

### 📋 Phase 3: Mobile App (TODO)
- [ ] Initialize React Native in apps/mobile
- [ ] Configure @rekt/* packages for RN
- [ ] Implement navigation (React Navigation)
- [ ] Adapt UI components for mobile
- [ ] Platform-specific features

### 📋 Phase 4: Features Migration (TODO)
- [ ] Pool explorer (radar view)
- [ ] Pool detail page
- [ ] Charts library integration
- [ ] Keepers UI (5 panels)
- [ ] Observer dashboard
- [ ] Wallet integration (Keplr)

---

## 📚 Key Concepts

### Mono-repo Benefits
- **Code sharing**: UI components, types, and logic shared between Web + Mobile
- **Atomic commits**: One PR can update web, mobile, and shared packages
- **Type safety**: End-to-end TypeScript across all apps
- **Faster builds**: Turborepo caches and parallelizes tasks

### Package Structure
Each package is independently versionable and can be published to npm (if needed).

Packages follow this structure:
```
packages/my-package/
├── src/
│   └── index.ts        # Main entry point
├── package.json        # Dependencies and scripts
└── tsconfig.json       # TypeScript config (optional)
```

### Import Pattern
Apps import from packages using aliases:
```typescript
// In apps/web/app/page.tsx
import { QuadrantZone } from '@rekt/ui';
import { usePoolStore } from '@rekt/core';
import { fetchPools } from '@rekt/api';
import type { Pool, League } from '@rekt/types';
```

---

## 🎨 Design System

### Colors
- **Dark mode**: Radix Gray scale (gray-1 to gray-12)
- **Light mode**: Radix Gray scale (inverted)
- **Accent**: AKIRA Neo-Tokyo (red #FF0040, cyan #00E5FF)

### Typography
- **Font**: Inter (400, 500, 600)
- **Sizes**: 10px to 48px (8px scale)
- **Lowercase labels**: Radix UI convention

### Components
- **Radix UI**: Unstyled, accessible primitives
- **shadcn/ui**: Pre-styled components (bg-card, text-foreground, etc.)
- **Tailwind CSS**: Utility-first styling

---

## 🔗 References

- **Legacy codebase**: `../rekt-frontend-backup/` (backup for migration)
- **v0.app base**: `C:/tmp/V0/` (original generation)
- **Design docs**: See `../rekt-docs/SOURCE_OF_TRUTH/`

---

## 📝 Notes

### Why Mono-repo?
The previous architecture had duplication between web features that could be mobile features. With this mono-repo:
- Share 80% of business logic (stores, API clients, types)
- Share 60% of UI components (with platform adapters)
- Single source of truth for game mechanics

### Why pnpm + Turborepo?
- **pnpm**: Fastest package manager, efficient disk usage
- **Turborepo**: Smart caching, parallel execution, remote caching support

### Migration Strategy
1. ✅ Build foundation (packages + tooling)
2. 🚧 Implement web app (Next.js with new UI)
3. 📋 Add mobile app (React Native)
4. 📋 Migrate all features from legacy
5. 📋 Deprecate legacy codebase

**Timeline**: 6-8 weeks for complete migration.

---

**Version**: 2.0.0-alpha
**Last Updated**: November 5, 2025
**Maintainer**: rekt-labs team
