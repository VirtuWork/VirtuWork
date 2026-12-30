import { ArrowRight, Bot, FolderKanban, Gamepad2, Settings, Trophy, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { useAppStore } from '../store/useAppStore';

const MODULE_CARDS = [
  {
    title: '2D Virtual Office',
    description: 'Phaser 3 spatial workspace with avatars, rooms, and real-time presence.',
    to: '/office',
    phase: 'Phase 4–5',
    icon: Gamepad2,
  },
  {
    title: 'Projects & Kanban',
    description: 'Organizations, role-based projects, drag-and-drop tasks, and activity logs.',
    to: '/projects',
    phase: 'Phase 3 & 6',
    icon: FolderKanban,
  },
  {
    title: 'LiveKit Meetings',
    description: '1:1 audio, group video rooms, screen sharing, and meeting transcripts.',
    to: '/meetings',
    phase: 'Phase 7',
    icon: Video,
  },
  {
    title: 'Gamification',
    description: 'Contribution-based XP, levels, achievements, and unlockable avatar gear.',
    to: '/gamification',
    phase: 'Phase 8',
    icon: Trophy,
  },
  {
    title: 'AI Workflows',
    description: 'Ollama project assistant, task breakdown, meeting summaries, and risk checks.',
    to: '/ai',
    phase: 'Phase 9',
    icon: Bot,
  },
  {
    title: 'Account & Settings',
    description: 'Authentication, profile customization, and organization preferences.',
    to: '/settings',
    phase: 'Phase 2',
    icon: Settings,
  },
] as const;

export function OverviewPage() {
  const presenceStatus = useAppStore((state) => state.presenceStatus);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Workspace Overview"
        subtitle="WorkSync frontend shell is active. Select a workspace module below to inspect its route."
        badge={`Status: ${presenceStatus.replace('_', ' ')}`}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MODULE_CARDS.map(({ title, description, to, phase, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-indigo-300 hover:shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  {phase}
                </span>
              </div>
              <h2 className="mt-4 text-base font-semibold text-slate-900 group-hover:text-indigo-600">
                {title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{description}</p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-indigo-600">
              <span>Open module</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
