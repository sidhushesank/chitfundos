# ChitFundOS

A full-stack SaaS platform for managing **chit funds** — a rotating savings and credit association system widely used in India. ChitFundOS enables organizers to create and manage chit fund groups, run live bidding auctions, track payments and finances, and generate reports — all from a single dashboard.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Pages & Routes](#pages--routes)
- [Components](#components)
- [Current Status](#current-status)
- [What's Next](#whats-next)

---

## Overview

ChitFundOS supports three user roles:

| Role | Description |
|------|-------------|
| **Super Admin** | Platform-wide oversight — manages organizers, views revenue analytics, system settings |
| **Organizer** | Creates and manages chit fund groups, runs bidding sessions, tracks member payments |
| **Member** | Joins groups, participates in live auctions, views payment history |

The platform covers the full lifecycle of a chit fund: group creation → member onboarding → monthly bidding auctions → payment tracking → financial reporting.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| UI Library | React 19 |
| Styling | Tailwind CSS 4 |
| Charts | Recharts 3 |
| Animations | Framer Motion 12 |
| Icons | Lucide React |
| Auth (planned) | Supabase Auth |
| Database (planned) | Supabase (PostgreSQL) |
| Utilities | clsx, tailwind-merge |

---

## Features

### Completed (UI)

- **Landing Page** — Marketing page with hero section, feature highlights, and CTA
- **Authentication** — Login and registration pages with form validation UI (mock auth)
- **Dashboard Layout** — Collapsible sidebar with expandable menu sections, responsive mobile drawer, dark/light theme toggle, topbar with search and notifications
- **Super Admin Dashboard** — Stats cards, revenue charts, organizer management table, organizer detail view
- **Organizer Dashboard** — 9 data visualization cards (revenue, earnings, orders, transactions, payments, sales by state) using Recharts
- **Groups** — Group list with search/filter, create group form, join requests management with approve/reject actions
- **Bidding** — Live auction cards with countdown timers, bid counts, place bid UI, recent completed auctions table
- **Finance** — Payment tracking (incoming/outgoing), invoice management with status badges, expense tracking by category
- **Reports** — Monthly, quarterly, and yearly reports with stat cards, performance breakdowns, and highlights
- **Admin** — User management table, roles & permissions view, system settings (platform name, currency, notifications)
- **Settings** — Tabbed interface for profile, notification preferences, and security (password change)
- **Help & Support** — Documentation page, support ticket submission, AI assistant chat interface

### Not Yet Implemented

- Supabase authentication (real login/logout/session management)
- Database schema and migrations
- API routes and server actions
- State management (Zustand store)
- Type definitions (User, Chit, Cycle models)
- Custom hooks (useAuth, useChits, useUserRole)
- Service layer (auth, bidding, chit services)
- Route protection middleware
- Form validation (no Zod/react-hook-form yet)
- Reusable UI primitives (Button, Input, Table, Modal, Dialog)
- Dark mode CSS variables and `dark:` Tailwind variants
- Error boundaries and 404/500 pages
- Loading states and skeleton loaders
- Real-time bidding (WebSockets)

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/                    # Auth route group (unused, pages are at root)
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/               # All dashboard pages
│   │   ├── layout.tsx             # Wraps children in DashboardLayout (sidebar + topbar)
│   │   ├── admin/
│   │   │   ├── roles/page.tsx
│   │   │   ├── settings/page.tsx
│   │   │   └── users/page.tsx
│   │   ├── bidding/page.tsx
│   │   ├── finance/
│   │   │   ├── expenses/page.tsx
│   │   │   ├── invoices/page.tsx
│   │   │   └── payments/page.tsx
│   │   ├── groups/
│   │   │   ├── create/page.tsx
│   │   │   ├── page.tsx
│   │   │   └── requests/page.tsx
│   │   ├── help/
│   │   │   ├── assistant/page.tsx
│   │   │   ├── docs/page.tsx
│   │   │   └── support/page.tsx
│   │   ├── member/                # Member pages (empty, to be built)
│   │   ├── organizer/
│   │   │   ├── page.tsx           # Organizer dashboard with chart grid
│   │   │   ├── bidding/           # Empty
│   │   │   ├── groups/            # Empty
│   │   │   ├── members/           # Empty
│   │   │   └── payments/          # Empty
│   │   ├── reports/
│   │   │   ├── monthly/page.tsx
│   │   │   ├── quarterly/page.tsx
│   │   │   └── yearly/page.tsx
│   │   ├── settings/page.tsx
│   │   └── super-admin/
│   │       ├── analytics/         # Empty
│   │       ├── chits/             # Empty
│   │       ├── page.tsx           # Super admin dashboard
│   │       └── users/
│   │           ├── [organizerId]/page.tsx
│   │           └── page.tsx
│   ├── api/                       # API routes (empty)
│   ├── globals.css                # Tailwind config, CSS variables, global styles
│   ├── layout.tsx                 # Root layout (Inter font, body styles)
│   ├── page.tsx                   # Landing page
│   ├── login/page.tsx             # Login page
│   └── register/page.tsx          # Registration page
├── components/
│   ├── cards/                     # 10 data visualization card components
│   │   ├── CardWrapper.tsx        # Reusable card container
│   │   ├── OrdersCard.tsx
│   │   ├── PaymentHistoryCard.tsx
│   │   ├── RadialStatsCard.tsx
│   │   ├── RevenueChartCard.tsx
│   │   ├── SalesByCountry.tsx
│   │   ├── SendFormsCard.tsx
│   │   ├── TotalEarningsCard.tsx
│   │   ├── TotalRevenueCard.tsx
│   │   └── TransactionsCard.tsx
│   ├── charts/                    # Empty (charts live in cards/)
│   ├── dashboard/
│   │   ├── DashboardGrid.tsx      # 12-column CSS grid layout
│   │   ├── Layout.tsx             # Sidebar + Topbar + main content shell
│   │   ├── Sidebar.tsx            # Collapsible sidebar with mobile drawer
│   │   ├── Topbar.tsx             # Search, notifications, user menu
│   │   └── slots.tsx             # Grid slot components (TopCard, LeftLarge, etc.)
│   ├── forms/                     # Empty
│   ├── modals/                    # Empty
│   └── ui/
│       └── badge.tsx              # Badge component
├── constants/
│   ├── config.ts                  # Empty
│   └── roles.ts                   # Empty
├── features/                      # Feature modules (all empty)
│   ├── auth/
│   ├── bidding/
│   ├── chit/
│   ├── group/
│   ├── member/
│   ├── notifications/
│   └── payments/
├── hooks/
│   ├── useAuth.ts                 # Empty
│   ├── useChits.ts                # Empty
│   └── useUserRole.ts             # Empty
├── lib/
│   └── supabase.ts                # Empty
├── services/
│   ├── auth.service.ts            # Empty
│   ├── bidding.service.ts         # Empty
│   └── chit.service.ts            # Empty
├── store/
│   └── useStore.ts                # Empty
├── styles/                        # Empty
└── types/
    ├── chit.types.ts              # Empty
    ├── cycle.types.ts             # Empty
    └── user.types.ts              # Empty
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

```bash
git clone https://github.com/your-username/chitfundos.git
cd chitfundos
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

---

## Pages & Routes

| Route | Description | Status |
|-------|-------------|--------|
| `/` | Landing page | Complete |
| `/login` | Login form (mock auth) | Complete (UI) |
| `/register` | Registration form (mock auth) | Complete (UI) |
| `/super-admin` | Super admin dashboard with stats + charts | Complete (mock data) |
| `/super-admin/users` | Organizer management table | Complete (mock data) |
| `/super-admin/users/[id]` | Organizer detail view | Complete (mock data) |
| `/organizer` | Organizer dashboard (9 chart cards) | Complete (mock data) |
| `/groups` | Chit fund groups list | Complete (mock data) |
| `/groups/create` | Create new group form | Complete (mock data) |
| `/groups/requests` | Join requests (approve/reject) | Complete (mock data) |
| `/bidding` | Live auctions + recent completed | Complete (mock data) |
| `/finance/payments` | Payment tracking | Complete (mock data) |
| `/finance/invoices` | Invoice management | Complete (mock data) |
| `/finance/expenses` | Expense tracking | Complete (mock data) |
| `/reports/monthly` | Monthly report | Complete (mock data) |
| `/reports/quarterly` | Quarterly report | Complete (mock data) |
| `/reports/yearly` | Yearly report | Complete (mock data) |
| `/admin/users` | User management | Complete (mock data) |
| `/admin/roles` | Roles & permissions | Complete (mock data) |
| `/admin/settings` | System settings | Complete (mock data) |
| `/settings` | User settings (profile/notifications/security) | Complete (mock data) |
| `/help/docs` | Documentation | Complete (mock data) |
| `/help/support` | Support tickets | Complete (mock data) |
| `/help/assistant` | AI assistant chat | Complete (mock data) |

---

## Components

### Layout

| Component | File | Description |
|-----------|------|-------------|
| `DashboardLayout` | `dashboard/Layout.tsx` | Sidebar + Topbar + scrollable main content |
| `Sidebar` | `dashboard/Sidebar.tsx` | Collapsible sidebar with expandable menu sections, mobile drawer, theme toggle, user profile |
| `Topbar` | `dashboard/Topbar.tsx` | Page title, search input, notification bell, user avatar dropdown |
| `DashboardGrid` | `dashboard/DashboardGrid.tsx` | 12-column CSS grid wrapper |
| `Slot` components | `dashboard/slots.tsx` | Grid layout slots (TopCard, LeftLarge, CenterLarge, RightSmall, BottomCard) |

### Cards

| Component | Description |
|-----------|-------------|
| `CardWrapper` | Reusable card container (white bg, border, rounded-xl, shadow) |
| `TotalRevenueCard` | Revenue KPI with period selector + AreaChart sparkline |
| `TotalEarningsCard` | Earnings with stats (total/avg/min/max) + SVG sparkline |
| `OrdersCard` | Orders metric with AreaChart |
| `RevenueChartCard` | Full ComposedChart (bar + area) with year/metric selectors |
| `RadialStatsCard` | Donut chart with center percentage display |
| `PaymentHistoryCard` | Payment card list with sparklines |
| `TransactionsCard` | Transaction list with filters + net summary |
| `SalesByCountry` | Expandable accordion of sales by Indian state |
| `SendFormsCard` | Forms metric with AreaChart |

### UI

| Component | Description |
|-----------|-------------|
| `Badge` | Reusable pill-shaped badge with customizable className |

---

## Current Status

### What Works

- Full responsive sidebar with collapse/expand, mobile drawer, Framer Motion animations
- 21 dashboard pages with complete UI (tables, forms, stat cards, charts)
- 10 data visualization card components with interactive period/metric selectors
- Dark/light theme toggle (sidebar only, not applied app-wide yet)
- Role-based sidebar menu structure (hardcoded to ORGANIZER)
- Landing page, login, and registration pages

### What Needs Building

| Priority | Task |
|----------|------|
| High | Supabase setup (project, tables, auth) |
| High | `.env.local` with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| High | `src/lib/supabase.ts` — Supabase client initialization |
| High | Type definitions (`user.types.ts`, `chit.types.ts`, `cycle.types.ts`) |
| High | Auth implementation (real login/register/logout with Supabase) |
| High | Middleware for route protection |
| Medium | Service layer (auth, bidding, chit services) |
| Medium | State management (Zustand store) |
| Medium | Custom hooks (useAuth, useChits, useUserRole) |
| Medium | API routes / Server actions |
| Medium | Replace hardcoded data with real fetched data |
| Medium | Reusable UI primitives (Button, Input, Select, Table, Modal) |
| Low | Form validation (Zod + react-hook-form) |
| Low | Error boundaries, 404/500 pages |
| Low | Loading states, skeleton loaders |
| Low | Dark mode CSS variables + `dark:` Tailwind variants |
| Low | Real-time bidding (WebSockets) |

---

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#1e40af` (blue-800) | Actions, links, active states |
| Background | `#f8fafc` (slate-50) | Page background |
| Card BG | `#ffffff` | Cards, modals |
| Sidebar BG | `#0f172a` (slate-900) | Sidebar background |
| Text Primary | `#0f172a` | Headings |
| Text Secondary | `#64748b` | Body text |
| Text Muted | `#94a3b8` | Captions, labels |
| Success | `#059669` (emerald-600) | Active status, positive change |
| Danger | `#dc2626` (red-600) | Errors, rejected status |
| Warning | `#d97706` (amber-600) | Pending status |
| Border | `#e2e8f0` (slate-200) | Card/table borders |

**Typography:** Inter (via `next/font/google`) with system font fallbacks.

**Spacing:** Consistent use of Tailwind spacing scale (p-2, p-3, p-4, p-6, gap-2, gap-3, gap-4).

**Border radius:** `rounded-lg` (8px) for inputs/buttons, `rounded-xl` (12px) for cards.

---

## License

Private — All rights reserved.
