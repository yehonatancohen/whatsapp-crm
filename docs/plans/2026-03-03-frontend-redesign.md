# Frontend Redesign Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Rewrite the frontend into a dark admin dashboard with sidebar navigation, stats bar, and polished account cards using emerald accent.

**Architecture:** Fixed sidebar layout with main content area. Sidebar holds nav items (Dashboard, Accounts, Messages, Settings — visual only). Main area has header, stats bar, and responsive card grid. Add Account moves from inline form to modal dialog.

**Tech Stack:** React 19, Tailwind CSS v4, qrcode.react. No new dependencies.

---

### Task 1: Update index.html and global CSS

**Files:**
- Modify: `frontend/index.html`
- Modify: `frontend/src/index.css`

**Step 1: Update index.html title and add Inter font**

Replace `frontend/index.html` with:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <title>parties247 — WhatsApp Manager</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

**Step 2: Update index.css with base styles**

Replace `frontend/src/index.css` with:

```css
@import "tailwindcss";

@theme {
  --font-sans: 'Inter', sans-serif;
}

body {
  @apply bg-slate-950 text-slate-100 antialiased;
}
```

**Step 3: Verify** — Run `npm run dev` in frontend/, confirm dark background and Inter font loads.

---

### Task 2: Create Sidebar component

**Files:**
- Create: `frontend/src/components/Sidebar.tsx`

**Step 1: Create the Sidebar component**

```tsx
import { useState } from 'react';

const navItems = [
  {
    label: 'Dashboard',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    label: 'Accounts',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: 'Messages',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    label: 'Settings',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1.08 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1.08 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1.08H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1.08z" />
      </svg>
    ),
  },
];

interface Props {
  activePage: string;
  onNavigate: (page: string) => void;
}

export function Sidebar({ activePage, onNavigate }: Props) {
  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-slate-900 border-r border-slate-800 flex flex-col z-30">
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-4.5 h-4.5">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.96 7.96 0 0 1-4.11-1.14l-.29-.174-3.01.79.8-2.93-.19-.3A7.96 7.96 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" />
            </svg>
          </div>
          <span className="text-slate-100 font-semibold text-lg">parties247</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = activePage === item.label;
            return (
              <li key={item.label}>
                <button
                  onClick={() => onNavigate(item.label)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-500/10 text-emerald-400 border-l-2 border-emerald-400'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
```

**Step 2: Verify** — Not yet wired up, just confirm no TypeScript errors by running `npx tsc --noEmit` from `frontend/`.

---

### Task 3: Create StatsBar component

**Files:**
- Create: `frontend/src/components/StatsBar.tsx`

**Step 1: Create the StatsBar component**

```tsx
import type { AccountResponse } from '../types';

interface Props {
  accounts: AccountResponse[];
}

export function StatsBar({ accounts }: Props) {
  const total = accounts.length;
  const active = accounts.filter((a) => a.status === 'AUTHENTICATED').length;
  const qrPending = accounts.filter((a) => a.status === 'QR_READY').length;
  const disconnected = accounts.filter((a) => a.status === 'DISCONNECTED').length;

  const stats = [
    {
      label: 'Total',
      value: total,
      color: 'text-slate-100',
      bg: 'bg-slate-800/50',
      iconColor: 'text-slate-400',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      label: 'Active',
      value: active,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/5',
      iconColor: 'text-emerald-500',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
    },
    {
      label: 'QR Pending',
      value: qrPending,
      color: 'text-sky-400',
      bg: 'bg-sky-500/5',
      iconColor: 'text-sky-500',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <path d="M14 14h7v7" />
        </svg>
      ),
    },
    {
      label: 'Disconnected',
      value: disconnected,
      color: 'text-red-400',
      bg: 'bg-red-500/5',
      iconColor: 'text-red-500',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`${stat.bg} border border-slate-700/50 rounded-xl px-4 py-4 flex items-center gap-4`}
        >
          <div className={`${stat.iconColor}`}>{stat.icon}</div>
          <div>
            <p className={`text-2xl font-semibold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-500 uppercase tracking-wide">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
```

---

### Task 4: Create AddAccountModal component

**Files:**
- Create: `frontend/src/components/AddAccountModal.tsx`

Replaces the old `AddAccountForm` inline form with a centered modal dialog.

**Step 1: Create the modal**

```tsx
import { useState, useEffect } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
  onAdd: (id: string, proxy: string) => Promise<void>;
}

export function AddAccountModal({ open, onClose, onAdd }: Props) {
  const [id, setId] = useState('');
  const [proxy, setProxy] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setId('');
      setProxy('');
      setError(null);
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (open) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!id.trim() || !proxy.trim()) return;

    setSubmitting(true);
    setError(null);
    try {
      await onAdd(id.trim(), proxy.trim());
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to add account');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Dialog */}
      <form
        onSubmit={handleSubmit}
        className="relative bg-slate-900 border border-slate-700/50 rounded-2xl p-6 w-full max-w-md shadow-2xl"
      >
        <h2 className="text-lg font-semibold text-slate-100 mb-5">Add Account</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Account ID</label>
            <input
              type="text"
              placeholder="e.g. account-1"
              value={id}
              onChange={(e) => setId(e.target.value)}
              autoFocus
              className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-3.5 py-2.5 text-sm placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Proxy URL</label>
            <input
              type="text"
              placeholder="e.g. http://user:pass@host:port"
              value={proxy}
              onChange={(e) => setProxy(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-3.5 py-2.5 text-sm placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
            />
          </div>
        </div>

        {error && <p className="text-red-400 text-sm mt-3">{error}</p>}

        <div className="flex justify-end gap-3 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm text-slate-400 hover:text-slate-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting || !id.trim() || !proxy.trim()}
            className="px-5 py-2 text-sm font-medium bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
          >
            {submitting ? 'Adding...' : 'Add Account'}
          </button>
        </div>
      </form>
    </div>
  );
}
```

---

### Task 5: Rewrite AccountCard component

**Files:**
- Modify: `frontend/src/components/AccountCard.tsx`

**Step 1: Rewrite with new design**

```tsx
import { QRCodeSVG } from 'qrcode.react';
import type { AccountResponse } from '../types';

const statusConfig: Record<string, { color: string; dot: string; label: string }> = {
  INITIALIZING: { color: 'text-amber-400', dot: 'bg-amber-400', label: 'Initializing' },
  QR_READY: { color: 'text-sky-400', dot: 'bg-sky-400', label: 'QR Ready' },
  AUTHENTICATED: { color: 'text-emerald-400', dot: 'bg-emerald-400', label: 'Connected' },
  DISCONNECTED: { color: 'text-red-400', dot: 'bg-red-400', label: 'Disconnected' },
};

interface Props {
  account: AccountResponse;
  onRemove: (id: string) => Promise<void>;
}

export function AccountCard({ account, onRemove }: Props) {
  const status = statusConfig[account.status] ?? {
    color: 'text-slate-400',
    dot: 'bg-slate-400',
    label: account.status,
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 hover:border-slate-600/50 transition-colors group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-slate-100 font-medium text-sm">{account.id}</h3>
          <div className="flex items-center gap-2 mt-1.5">
            <span className={`w-2 h-2 rounded-full ${status.dot} animate-pulse`} />
            <span className={`text-xs font-medium ${status.color}`}>{status.label}</span>
          </div>
        </div>
        <button
          onClick={() => onRemove(account.id)}
          className="text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
          title="Remove account"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <path d="M3 6h18" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </button>
      </div>

      {/* QR Code */}
      {account.status === 'QR_READY' && account.qrCode && (
        <div className="bg-white rounded-lg p-3 inline-block mt-1">
          <QRCodeSVG value={account.qrCode} size={180} />
        </div>
      )}

      {/* Initializing spinner */}
      {account.status === 'INITIALIZING' && (
        <div className="flex items-center gap-2 mt-2 text-slate-500 text-xs">
          <svg className="animate-spin w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Connecting...
        </div>
      )}

      {/* Error */}
      {account.error && (
        <p className="text-red-400 text-xs mt-3 bg-red-500/10 rounded-lg px-3 py-2">
          {account.error}
        </p>
      )}
    </div>
  );
}
```

---

### Task 6: Rewrite Dashboard and App layout

**Files:**
- Modify: `frontend/src/components/Dashboard.tsx`
- Modify: `frontend/src/App.tsx`

**Step 1: Rewrite Dashboard.tsx**

```tsx
import { useState } from 'react';
import { useAccounts } from '../hooks/useAccounts';
import { StatsBar } from './StatsBar';
import { AccountCard } from './AccountCard';
import { AddAccountModal } from './AddAccountModal';

export function Dashboard() {
  const { accounts, loading, error, addAccount, removeAccount } = useAccounts();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-100">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your WhatsApp accounts</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Account
        </button>
      </div>

      {/* Stats */}
      <StatsBar accounts={accounts} />

      {/* Error */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mb-6">
          <p className="text-red-400 text-sm">Backend error: {error}</p>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center py-20">
          <svg className="animate-spin w-6 h-6 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </div>
      )}

      {/* Account Cards */}
      {!loading && accounts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {accounts.map((account) => (
            <AccountCard key={account.id} account={account} onRemove={removeAccount} />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && accounts.length === 0 && !error && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-slate-600">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <h3 className="text-slate-300 font-medium mb-1">No accounts yet</h3>
          <p className="text-slate-500 text-sm mb-4">Add your first WhatsApp account to get started.</p>
          <button
            onClick={() => setModalOpen(true)}
            className="text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-colors"
          >
            + Add Account
          </button>
        </div>
      )}

      {/* Modal */}
      <AddAccountModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={addAccount}
      />
    </>
  );
}
```

**Step 2: Rewrite App.tsx to include sidebar layout**

```tsx
import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';

function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  return (
    <div className="flex min-h-screen">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="flex-1 ml-60 p-8">
        {activePage === 'Dashboard' && <Dashboard />}
        {activePage !== 'Dashboard' && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <h2 className="text-xl font-semibold text-slate-300 mb-2">{activePage}</h2>
            <p className="text-slate-500 text-sm">Coming soon</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
```

---

### Task 7: Delete old AddAccountForm and verify

**Files:**
- Delete: `frontend/src/components/AddAccountForm.tsx`

**Step 1:** Delete `AddAccountForm.tsx` — it's replaced by `AddAccountModal.tsx`.

**Step 2:** Run `npx tsc --noEmit` from `frontend/` to confirm no type errors.

**Step 3:** Run `npm run dev` and visually confirm:
- Sidebar with 4 nav items, emerald active state on Dashboard
- Header with title + Add Account button
- Stats bar with 4 metrics
- Account cards in grid
- Clicking "Add Account" opens modal
- Clicking sidebar nav items switches pages (placeholder for non-Dashboard)
- Dark slate background with emerald accent throughout

---
