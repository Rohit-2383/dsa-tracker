'use client';

import { memo, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigationItems = [
  { href: '/', label: 'Dashboard' },
  { href: '/problems', label: 'Problems' },
  { href: '/progress', label: 'Progress' },
];

const Sidebar = memo(() => {
  const pathname = usePathname();

  const navItems = useMemo(() =>
    navigationItems.map((item) => ({
      ...item,
      isActive: pathname === item.href,
    })), [pathname]
  );

  return (
    <div className="w-64 bg-bg-primary text-text-primary h-screen p-6 border-r border-border-subtle flex flex-col">
      <h1 className="text-2xl font-semibold mb-8 text-text-primary">
        DSA Tracker
      </h1>
      <nav className="flex-1">
        <ul className="space-y-2" role="navigation" aria-label="Main navigation">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`block px-3 py-2 rounded-lg transition-all duration-200 ${
                  item.isActive
                    ? 'bg-bg-elevated text-accent-primary border border-border-strong'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-secondary'
                }`}
                aria-current={item.isActive ? 'page' : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
});

Sidebar.displayName = 'Sidebar';

export default Sidebar;