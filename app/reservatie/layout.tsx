import type { Metadata } from 'next';

// The booking pages are client components, so their metadata lives here.
// They sit behind an access code: keep them out of search results.
export const metadata: Metadata = {
  title: 'Afspraak boeken | Vigilis Law Consult',
  robots: { index: false, follow: false },
};

export default function ReservatieLayout({ children }: { children: React.ReactNode }) {
  return children;
}
