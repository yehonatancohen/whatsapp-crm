import { useState, useEffect, useRef, useCallback } from 'react';
import type { AccountResponse } from '../types';

const API_URL = 'http://localhost:3001/api/accounts';
const POLL_INTERVAL = 4000;

export function useAccounts() {
  const [accounts, setAccounts] = useState<AccountResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchAccounts = useCallback(async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: AccountResponse[] = await res.json();
      setAccounts(data);
      setError(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to fetch');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAccounts();
    intervalRef.current = setInterval(fetchAccounts, POLL_INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchAccounts]);

  const addAccount = useCallback(async (id: string, proxy?: string) => {
    const body: Record<string, string> = { id };
    if (proxy) body.proxy = proxy;

    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body.error || `HTTP ${res.status}`);
    }
    // Refresh immediately so the new card appears
    await fetchAccounts();
  }, [fetchAccounts]);

  const removeAccount = useCallback(async (id: string) => {
    const res = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (!res.ok && res.status !== 404) {
      throw new Error(`HTTP ${res.status}`);
    }
    await fetchAccounts();
  }, [fetchAccounts]);

  return { accounts, loading, error, addAccount, removeAccount };
}
