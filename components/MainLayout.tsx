'use client';

import { useDiligence } from '@/hooks/useDiligence';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const ADMIN_LINKS = [
  { label: 'Dashboard', href: '/dashboard/admin', icon: '📊', group: 'Workspace' },
  { label: 'Requests', href: '/requests/admin', icon: '📋', group: 'Workspace' },
  { label: 'Data Room', href: '/data-room/admin', icon: '🗂️', group: 'Workspace' },
  { label: 'Reminders', href: '/reminders/admin', icon: '⏰', group: 'Workspace' },
];

const CLIENT_LINKS = [
  { label: 'Dashboard', href: '/dashboard/client', icon: '📊', group: 'Workspace' },
  { label: 'My Requests', href: '/requests/client', icon: '📝', group: 'Workspace' },
  { label: 'Shared Files', href: '/shared-files', icon: '📄', group: 'Workspace' },
];

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const { userRole, setUserRole } = useDiligence();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Check if we're on login page (no layout needed)
  const isLoginPage = pathname === '/';

  useEffect(() => {
    if (!userRole && !isLoginPage) {
      router.push('/');
    }
  }, [userRole, router, isLoginPage]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setSidebarOpen(true);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!userRole) {
    return <>{children}</>;
  }

  const isAdmin = userRole === 'admin';
  const links = isAdmin ? ADMIN_LINKS : CLIENT_LINKS;

  const handleLogout = () => {
    setUserRole(null);
    router.push('/');
  };

  const isDetailPage = pathname.includes('/admin/') || pathname.includes('/client/');

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <div
        className={cn(
          'fixed left-0 top-0 h-full z-40 transition-all duration-300 md:static md:transition-none bg-white border-r border-slate-200',
          sidebarOpen ? 'w-64' : 'w-20',
          isMobile && !sidebarOpen && '-left-full'
        )}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-200">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <span className="text-2xl">📊</span>
              <div>
                <h1 className="font-bold text-slate-900 text-sm">Atlas</h1>
                <p className="text-xs text-slate-500">
                  {isAdmin ? 'Broker' : 'Client'}
                </p>
              </div>
            </div>
          )}
          {!isMobile && (
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 hover:bg-slate-100 rounded-lg transition"
              aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            >
              {sidebarOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              )}
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <div className="space-y-1">
            {links.map((link) => {
              const isActive =
                pathname === link.href ||
                (pathname.startsWith(link.href) && link.href !== '/');

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    if (isMobile) {
                      setSidebarOpen(false);
                    }
                  }}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition',
                    isActive
                      ? 'bg-blue-100 text-blue-700 shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100'
                  )}
                  title={!sidebarOpen ? link.label : undefined}
                >
                  <span className="text-lg flex-shrink-0">{link.icon}</span>
                  {sidebarOpen && link.label}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="border-t border-slate-200 p-4">
          <button
            onClick={handleLogout}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition',
              !sidebarOpen && 'justify-center'
            )}
            title={!sidebarOpen ? 'Logout' : undefined}
          >
            <span className="text-lg flex-shrink-0">🚪</span>
            {sidebarOpen && 'Logout'}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-4">
            {isMobile && (
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            )}
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                {links.find((l) => l.href === pathname)?.label ||
                  (isDetailPage
                    ? 'Request Details'
                    : 'Dashboard')}
              </h2>
              <p className="text-xs text-slate-500">Live diligence workspace</p>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
