import type { Metadata } from 'next';
import AdminShell from './AdminShell';

// Admin pages never belong in search results
export const metadata: Metadata = {
  title: 'Beheer | Vigilis Law Consult',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
