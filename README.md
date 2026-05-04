# Accounting IAM/RBAC Demo

A demonstration application showcasing Identity & Access Management (IAM) and Role-Based Access Control (RBAC) for an accounting firm, built with Next.js and Descope.

## Overview

This app demonstrates how different roles within an accounting firm experience different levels of access to the same application:

- **Admin** -- Full system access: user management, audit logs, settings, all data
- **Manager** -- Client and report management across all firm clients
- **Staff** -- Access limited to assigned clients and their reports only
- **Client** -- Read-only view of own reports

### Key Features

- Email OTP authentication via Descope (no passwords)
- MFA enrollment (TOTP / authenticator app)
- Hierarchical RBAC with 11 permissions across 4 roles
- Multi-tenant data isolation (2 accounting firms)
- Visual permission matrix
- Audit logging (mock data + live Descope events)
- Descope admin widgets (User Management, Audit Management)

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js | 15.5.12 | App Router, SSR |
| React | 19.1.0 | UI framework |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Styling |
| Descope | @descope/nextjs-sdk | Authentication & IAM |

## Quick Start

### Prerequisites

- Node.js 18+
- npm
- A Descope account ([free tier](https://www.descope.com/) -- 7,500 MAU)

### 1. Clone & Install

```bash
git clone <repo-url>
cd IAM_RBAC_demo_project
npm install
```

### 2. Configure Environment

```bash
cp .env.local.example .env.local
```

Fill in the values:

```env
NEXT_PUBLIC_DESCOPE_PROJECT_ID=<your-descope-project-id>
DESCOPE_MANAGEMENT_KEY=<your-descope-management-key>
DESCOPE_TENANT_ID_FIRMA=<tenant-id-for-firm-a>
DESCOPE_TENANT_ID_FIRMB=<tenant-id-for-firm-b>
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Descope Console Setup

1. Create a Descope project at https://app.descope.com
2. Create **2 tenants** (e.g., "Shah & Associates", "Patel Financial Services")
3. Create **4 roles** in each tenant: `Admin`, `Manager`, `Staff`, `Client`
4. Create **5 test users** with tenant + role assignments (see Test Accounts below)
5. Enable **Static OTP codes** (Project Settings > Test Users) -- set code to `123456`
6. Configure the `sign-up-or-in` flow for **Email OTP**
7. Configure the `mfa-enrollment` flow for **TOTP** (authenticator app)
8. Set **session duration to 2+ hours** for demo stability
9. Copy your tenant IDs and add them to `.env.local` as `DESCOPE_TENANT_ID_FIRMA` and `DESCOPE_TENANT_ID_FIRMB`

### 4. Run

```bash
npm run dev
```

Open http://localhost:3000

## Test Accounts

All accounts use OTP code **`123456`** for login.

| Email | Name | Role | Tenant |
|-------|------|------|--------|
| `rajesh@shah-associates.com` | Rajesh Shah | Admin | Shah & Associates |
| `priya@shah-associates.com` | Priya Mehta | Manager | Shah & Associates |
| `amit@shah-associates.com` | Amit Desai | Staff | Shah & Associates |
| `vikram@vikramindustries.com` | Vikram Industries | Client | Shah & Associates |
| `neha@patelfinancial.com` | Neha Patel | Manager | Patel Financial Services |

## Application Routes

| Route | Access | Description |
|-------|--------|-------------|
| `/` | Public | Landing page |
| `/sign-in` | Public | Descope Email OTP login |
| `/dashboard` | All roles | Role-specific dashboard view |
| `/clients` | All roles | Client list (RBAC-filtered) |
| `/clients/[id]` | All roles | Client detail (resource-level access check) |
| `/reports` | All roles | Report list (RBAC-filtered) |
| `/reports/[id]` | All roles | Report detail (resource-level access check) |
| `/audit` | Admin | Audit log + Descope Audit widget |
| `/users` | Admin | Team members + Descope User Management widget |
| `/permissions` | Admin | RBAC permission matrix (11 x 4 grid) |
| `/settings` | Admin | Tenant config, MFA link, session info |
| `/settings/mfa` | Admin | TOTP enrollment via Descope |
| `/unauthorized` | Public | 403 Access Denied page |

## Architecture

### Authentication Flow

```
User --> /sign-in --> Descope Email OTP --> JWT issued (tenant + roles)
     --> Middleware validates JWT (auth only, no RBAC)
     --> Server component extracts role/tenant from JWT
     --> RBAC engine checks permissions
     --> Data layer filters by tenant + role
```

### RBAC Design

The permission engine (`src/lib/auth/rbac.ts`) uses a role-to-permission map. Access checks are **permission-driven**, not role-name-driven:

| Role | Permissions | Examples |
|------|-------------|---------|
| Admin | 11 (all) | `user:manage`, `audit:view`, `settings:manage` |
| Manager | 7 | `client:view-all`, `report:generate`, `report:view-all` |
| Staff | 4 | `client:view-assigned`, `report:view-assigned` |
| Client | 2 | `client:view-own`, `report:view-own` |

**Key principle**: Middleware handles authentication (who you are). Server components handle authorization (what you can do) via `requireRole()` and `getCurrentUser()`.

### Project Structure

```
src/
  app/
    (auth)/              # Login page
    (dashboard)/         # All protected pages (dashboard, clients, reports, etc.)
  components/
    admin/               # Descope widget wrappers (UserManagement, AuditManagement)
    dashboard/           # Dashboard views per role (AdminDashboard, RoleDashboard)
    layout/              # Sidebar, Header
    ui/                  # Badge, Card
  lib/
    auth/                # RBAC engine, session helpers, hooks, tenant mapping
    mock-data/           # Static data + RBAC-filtered access functions
    utils/               # Date formatting utilities
    navigation.ts        # Sidebar nav items with role-based visibility
  types/                 # TypeScript type definitions (User, Role, Permission, etc.)
  middleware.ts          # Descope auth middleware (JWT validation only)
```

## Mock Data

This is a demo app with static mock data (no database):

| Data | Count | Notes |
|------|-------|-------|
| Clients | 10 | 8 in Firm A, 2 in Firm B |
| Reports | 12 | 10 in Firm A, 2 in Firm B |
| Audit Logs | 13 | 10 in Firm A, 3 in Firm B |
| Users | 5 | 4 in Firm A, 1 in Firm B |

**Data assignments**:
- Staff user "Amit Desai" is assigned to 3 clients: Vikram Industries, Sunrise Textiles, Green Agro
- Client user "Vikram Industries" sees only their own data

## Known Issues

- **Descope widget console errors**: The UserManagement and AuditManagement widgets may show console errors if the logged-in user lacks the "Tenant Admin" role in Descope. The mock data sections on these pages work regardless.
- **MFA enrollment**: Requires the `mfa-enrollment` flow to be configured in the Descope console.
- **Turbopack cache**: Font cache can occasionally corrupt. Fix: `rm -rf .next` then restart dev server.

## Scripts

```bash
npm run dev       # Start dev server (Turbopack)
npm run build     # Production build
npm run start     # Start production server
npm run lint      # Run ESLint
```
