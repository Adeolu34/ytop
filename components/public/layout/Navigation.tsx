'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

import { menuItems } from './menu-items';

export default function Navigation() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <nav className="flex items-center gap-0.5 2xl:gap-1 whitespace-nowrap">
      {menuItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
        const hasChildren = item.children && item.children.length > 0;

        return (
          <div
            key={item.label}
            className="relative"
            onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            {hasChildren ? (
              <Link
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={clsx(
                  'flex items-center gap-1 px-3 2xl:px-3.5 py-2 text-sm font-medium transition-colors duration-150 rounded-lg cursor-pointer',
                  isActive
                    ? 'text-primary bg-primary/5 font-semibold'
                    : 'text-slate-700 dark:text-slate-300 hover:text-secondary hover:bg-slate-100/80 dark:hover:bg-white/5'
                )}
              >
                {item.label}
                <ChevronDown className={clsx(
                  'w-3.5 h-3.5 opacity-70 transition-transform duration-200',
                  openDropdown === item.label && 'rotate-180'
                )} />
              </Link>
            ) : (
              <Link
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={clsx(
                  'block px-3 2xl:px-3.5 py-2 text-sm font-medium transition-colors duration-150 rounded-lg cursor-pointer',
                  isActive
                    ? 'text-primary bg-primary/5 font-semibold'
                    : 'text-slate-700 dark:text-slate-300 hover:text-secondary hover:bg-slate-100/80 dark:hover:bg-white/5'
                )}
              >
                {item.label}
              </Link>
            )}

            {/* Dropdown Menu */}
            {hasChildren && openDropdown === item.label && (
              <div className="absolute top-full left-0 pt-1.5 z-50">
                <div className="w-60 bg-white dark:bg-surface-dark rounded-xl shadow-xl shadow-slate-900/10 border border-slate-200/80 dark:border-slate-700 p-1.5">
                  {item.children!.map((child) => {
                    const isChildActive = pathname === child.href;
                    return (
                      <Link
                        key={child.label}
                        href={child.href}
                        className={clsx(
                          'block px-3.5 py-2 text-sm rounded-lg transition-colors duration-150 cursor-pointer',
                          isChildActive
                            ? 'text-primary bg-primary/5 font-semibold'
                            : 'text-slate-700 dark:text-slate-300 hover:text-secondary hover:bg-slate-100/80 dark:hover:bg-white/10'
                        )}
                      >
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
