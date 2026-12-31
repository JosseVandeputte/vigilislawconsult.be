'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiUrl } from '@/lib/api-url';

/**
 * Checks auth status by calling GET /api/admin/me.
 * The adminSession HttpOnly cookie is sent automatically (credentials: 'include').
 */
export const useAdminAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    fetch(apiUrl('/api/admin/me'), { credentials: 'include' })
      .then((res) => {
        setIsLoggedIn(res.ok);
        setReady(true);
      })
      .catch(() => {
        setIsLoggedIn(false);
        setReady(true);
      });
  }, []);

  return { isLoggedIn, ready };
};

/**
 * Guards an admin page. Redirects to /admin/login when not authenticated.
 */
export const useRequireAdmin = () => {
  const router = useRouter();
  const { isLoggedIn, ready } = useAdminAuth();

  useEffect(() => {
    if (ready && !isLoggedIn) {
      router.push('/admin/login');
    }
  }, [ready, isLoggedIn, router]);

  return { isLoggedIn, ready };
};

export type Loaded<T> = { ok: true; data: T } | { ok: false; error: string };

/**
 * GETs an admin list without touching React state. Effects call it and apply
 * the result in `.then()`, so no state is set synchronously inside the effect
 * (react-hooks/set-state-in-effect), and an aborted request is simply dropped.
 * `key` is the property holding the list when the API wraps it in an object.
 */
export async function loadAdminList<T>(
  path: string,
  key: string,
  errorMessage: string,
  signal?: AbortSignal,
): Promise<Loaded<T[]>> {
  try {
    const response = await fetch(apiUrl(path), { credentials: 'include', signal });
    if (!response.ok) {
      const data = await response.json().catch(() => null);
      return { ok: false, error: data?.error ?? errorMessage };
    }
    const data = await response.json();
    return { ok: true, data: Array.isArray(data) ? data : (data?.[key] ?? []) };
  } catch (err) {
    if (signal?.aborted) throw err;
    return { ok: false, error: `Netwerkfout. ${errorMessage}` };
  }
}
