# Frontend Redesign: Dashboard Admin Panel

## Overview

Rewrite the parties247-whatsapp frontend from a basic dark Tailwind layout to a structured admin dashboard with sidebar navigation, stats bar, and polished account cards.

## Layout

```
+--------+--------------------------------------------------+
| SIDEBAR|  HEADER BAR                     [+ Add Account]  |
|--------|--------------------------------------------------|
| Logo   |  STATS BAR                                       |
|        |  Total: 5  |  Active: 3  |  QR: 1  |  Error: 1  |
| Dash   |--------------------------------------------------|
| Accts  |                                                   |
| Msgs   |  CONTENT AREA                                    |
| Config |  Account cards grid (2-3 cols)                   |
|        |                                                   |
+--------+--------------------------------------------------+
```

- **Sidebar**: Fixed left, icon+label nav. Logo at top. Active state: emerald left border + emerald text.
- **Header**: Page title left, "+ Add Account" button right.
- **Stats Bar**: 4 metric cards — Total, Active, QR Pending, Disconnected.
- **Content Area**: Responsive grid of account cards.

## Color Scheme — Dark + Emerald Accent

| Element              | Color                              |
|----------------------|------------------------------------|
| Page background      | slate-950                          |
| Sidebar              | slate-900                          |
| Cards                | slate-800/50 + border slate-700/50 |
| Primary text         | slate-100                          |
| Secondary text       | slate-400                          |
| Accent / CTA         | emerald-500 → emerald-600 hover    |
| Status: Connected    | emerald-400                        |
| Status: QR Ready     | sky-400                            |
| Status: Initializing | amber-400                          |
| Status: Disconnected | red-400                            |

## Components

### Sidebar
- Fixed left, ~240px wide on desktop
- Logo/brand at top
- Nav items: Dashboard, Accounts, Messages, Settings
- Each with inline SVG icon
- Active item: emerald left border + emerald text
- No routing — visual only, Dashboard active by default

### Header
- Page title on left
- "+ Add Account" button on right (emerald)

### Stats Bar
- 4 cards in a row below header
- Each: large number + label + colored icon
- Computed from accounts array

### Account Cards
- Status badge: colored dot + text
- QR code with clean framing when status is QR_READY
- Subtle remove button (icon)
- Hover elevation effect

### Add Account Modal
- Triggered by "+ Add Account" button
- Centered overlay with backdrop
- Fields: Account ID, Proxy URL
- Submit + Cancel buttons
- Replaces the current inline AddAccountForm

### Empty State
- Centered message when no accounts
- CTA button to add first account

## Tech Decisions

- Pure Tailwind CSS v4, no component library
- Inline SVG icons, no icon library
- No router — nav items are visual placeholders
- No new dependencies

## Navigation (placeholder)

| Item       | Icon       | Status      |
|------------|------------|-------------|
| Dashboard  | grid       | Active      |
| Accounts   | users      | Placeholder |
| Messages   | chat       | Placeholder |
| Settings   | gear       | Placeholder |
