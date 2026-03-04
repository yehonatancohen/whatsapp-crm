import { useAccounts } from '../hooks/useAccounts';
import { StatsBar } from './StatsBar';

export function Dashboard() {
  const { accounts, loading, error } = useAccounts();

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-100">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Overview of your WhatsApp automation</p>
        </div>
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
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <svg className="animate-spin w-6 h-6 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        </div>
      ) : (
        <div className="mt-6 bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
          <h2 className="text-lg font-medium text-slate-200 mb-4">Recent Activity</h2>
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <p className="text-slate-500 text-sm">No recent activity to show.</p>
          </div>
        </div>
      )}
    </>
  );
}
