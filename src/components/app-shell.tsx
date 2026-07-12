import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';

import {
  BarChart3,
  Bell,
  Briefcase,
  ChevronDown,
  Columns3,
  CreditCard,
  LayoutDashboard,
  Search,
  Settings,
  Sparkles,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';

type NavItem = {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  badge?: string;
};

const NAV: NavItem[] = [
  { to: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/jobs', label: 'Jobs', icon: Briefcase, badge: '6' },
  { to: '/app/candidates', label: 'Candidates', icon: Users, badge: '284' },
  { to: '/app/pipeline', label: 'Pipeline', icon: Columns3 },
  { to: '/app/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/app/notifications', label: 'Notifications', icon: Bell, badge: '12' },
  { to: '/app/billing', label: 'Billing', icon: CreditCard },
  { to: '/app/settings', label: 'Settings', icon: Settings },
];

export function AppShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  return (
    <div className="min-h-dvh bg-surface">
      <div className="mx-auto flex min-h-dvh max-w-[1600px]">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-sidebar lg:flex">
          <div className="flex h-16 items-center border-b border-sidebar-border px-5">
            <Logo />
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-5">
            <div className="mb-3 px-3">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Workspace
              </p>
              <button className="mt-2 flex w-full items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-left text-sm hover:bg-accent">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="grid size-7 shrink-0 place-items-center rounded-md bg-primary/10 font-mono text-[11px] font-bold text-primary">
                    AC
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">Acme Corp</p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      Growth plan
                    </p>
                  </div>
                </div>
                <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
              </button>
            </div>

            <nav className="mt-4 space-y-0.5">
              {NAV.map((item) => {
                const active = pathname.startsWith(item.to);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    href={item.to}
                    className={cn(
                      'group flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                      active
                        ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                        : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/40 hover:text-sidebar-foreground',
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={cn('size-4', active && 'text-primary')}
                        strokeWidth={2}
                      />
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="border-t border-sidebar-border p-4">
            <div className="rounded-lg border border-border bg-card p-3">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-primary" />
                <p className="text-xs font-semibold">AI Credits</p>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                <div className="h-full w-[62%] bg-primary" />
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground">
                6,200 / 10,000 used this month
              </p>
              <Button
                size="sm"
                variant="outline"
                className="mt-3 w-full text-xs"
              >
                Upgrade plan
              </Button>
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/80 px-6 backdrop-blur-md">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search candidates, jobs, or ask HireAI…"
                className="h-9 pl-9 text-sm"
              />
              <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                ⌘K
              </kbd>
            </div>

            <div className="ml-auto flex items-center gap-3">
              <Badge
                variant="secondary"
                className="hidden gap-1.5 md:inline-flex"
              >
                <span className="size-1.5 rounded-full bg-success animate-pulse" />
                <span className="text-[11px] font-semibold">AI Live</span>
              </Badge>
              <Link
                href="/app/notifications"
                className="relative rounded-md p-2 hover:bg-accent"
              >
                <Bell className="size-4" />
                <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-destructive" />
              </Link>
              <Avatar className="size-8">
                <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                  AR
                </AvatarFallback>
              </Avatar>
            </div>
          </header>

          <main className="flex-1 px-6 py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
