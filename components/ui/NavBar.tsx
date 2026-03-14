'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Target, Zap, TrendingUp, Calendar } from 'lucide-react';

interface NavBarProps {
  profileId: string;
}

export function NavBar({ profileId }: NavBarProps) {
  const pathname = usePathname();

  const tabs = [
    { href: `/${profileId}`, label: 'Home', Icon: Target, exact: true },
    { href: `/${profileId}/log`, label: 'Log', Icon: Zap, exact: false },
    { href: `/${profileId}/progress`, label: 'Progress', Icon: TrendingUp, exact: false },
    { href: `/${profileId}/plan`, label: 'Plan', Icon: Calendar, exact: false },
  ];

  return (
    <nav
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% - 40px)',
        maxWidth: '408px',
        backgroundColor: 'rgba(14, 16, 22, 0.88)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid var(--c-border-s)',
        borderRadius: '9999px',
        display: 'flex',
        zIndex: 50,
        padding: '0 8px',
      }}
    >
      {tabs.map(({ href, label, Icon, exact }) => {
        const isActive = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '10px 0',
              gap: '3px',
              color: isActive ? 'var(--c-accent)' : 'var(--c-text-3)',
              textDecoration: 'none',
              minHeight: '52px',
              transition: 'color 150ms ease',
            }}
          >
            <Icon size={18} strokeWidth={isActive ? 2 : 1.5} />
            <span
              style={{
                fontSize: '10px',
                fontWeight: 500,
                fontFamily: '"DM Sans", system-ui, sans-serif',
                letterSpacing: '0.03em',
              }}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
