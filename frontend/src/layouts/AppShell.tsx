import {
  Bot,
  FolderKanban,
  Gamepad2,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Sparkles,
  Trophy,
  Video,
  X,
} from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import type { PresenceStatus } from '../types/navigation';

const NAV_ITEMS = [
  { label: 'Overview', to: '/', icon: LayoutDashboard, end: true },
  { label: 'Virtual Office', to: '/office', icon: Gamepad2, end: false },
  { label: 'Projects & Tasks', to: '/projects', icon: FolderKanban, end: false },
  { label: 'Meetings', to: '/meetings', icon: Video, end: false },
  { label: 'Achievements', to: '/gamification', icon: Trophy, end: false },
  { label: 'AI Assistant', to: '/ai', icon: Bot, end: false },
  { label: 'Settings', to: '/settings', icon: Settings, end: false },
] as const;

const PRESENCE_META: Record<PresenceStatus, { label: string; dotClass: string }> = {
  available: { label: 'Available', dotClass: 'bg-emerald-500' },
  focus: { label: 'Focus', dotClass: 'bg-amber-500' },
  in_meeting: { label: 'In Meeting', dotClass: 'bg-indigo-500' },
  away: { label: 'Away', dotClass: 'bg-slate-400' },
};

export function AppShell() {
  const {
    sidebarCollapsed,
    mobileNavOpen,
    presenceStatus,
    toggleSidebar,
    setMobileNavOpen,
    setPresenceStatus,
  } = useAppStore();

  const activePresence = PRESENCE_META[presenceStatus];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {mobileNavOpen ? (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-200 bg-white transition-all duration-200 lg:static ${
          sidebarCollapsed ? 'lg:w-20' : 'lg:w-64'
        } ${mobileNavOpen ? 'w-64 translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        aria-label="Primary navigation"
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
              <Sparkles className="h-5 w-5" />
            </div>
            {!sidebarCollapsed ? (
              <div className="truncate">
                <span className="block text-sm font-bold tracking-tight text-slate-900">
                  WorkSync
                </span>
                <span className="block text-[11px] font-medium text-slate-500">
                  Virtual Workspace
                </span>
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700 lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {NAV_ITEMS.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileNavOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
              title={sidebarCollapsed ? label : undefined}
            >
              <Icon className="h-4.5 w-4.5 shrink-0" />
              {!sidebarCollapsed ? <span className="truncate">{label}</span> : null}
            </NavLink>
          ))}
        </nav>

        <div className="hidden border-t border-slate-200 p-3 lg:block">
          <button
            type="button"
            onClick={toggleSidebar}
            className="flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <>
                <PanelLeftClose className="h-4 w-4" />
                <span>Collapse sidebar</span>
              </>
            )}
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="rounded-md p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-medium text-slate-600">
              Phase 1 Shell · Frontend Foundation
            </span>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="presence-select" className="sr-only">
              Workspace presence status
            </label>
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
              <span className={`h-2 w-2 rounded-full ${activePresence.dotClass}`} />
              <select
                id="presence-select"
                value={presenceStatus}
                onChange={(event) => setPresenceStatus(event.target.value as PresenceStatus)}
                className="bg-transparent text-xs font-medium text-slate-700 focus:outline-none"
                aria-label="Workspace presence status"
              >
                <option value="available">Available</option>
                <option value="focus">Focus</option>
                <option value="in_meeting">In Meeting</option>
                <option value="away">Away</option>
              </select>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
