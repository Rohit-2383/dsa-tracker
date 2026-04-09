'use client';

import { memo } from 'react';
import Sidebar from './Sidebar';

const Layout = memo(({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen bg-bg-primary">
      <Sidebar />
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
});

Layout.displayName = 'Layout';

export default Layout;