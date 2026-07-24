import type { ReactNode } from 'react';

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex-1 flex flex-col w-full max-w-md mx-auto px-5 py-8 min-h-full">
      {children}
    </div>
  );
}
