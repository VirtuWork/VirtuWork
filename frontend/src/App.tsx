import { Bot, FolderKanban, Gamepad2, Settings, Trophy, Video } from 'lucide-react';
import { Route, Routes } from 'react-router-dom';
import { AppShell } from './layouts/AppShell';
import { ModulePlaceholderPage } from './pages/ModulePlaceholderPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OverviewPage } from './pages/OverviewPage';

export function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<OverviewPage />} />
        <Route
          path="/office"
          element={
            <ModulePlaceholderPage
              title="Virtual Office"
              subtitle="Interactive 2D multiplayer workspace powered by Phaser 3 and FastAPI WebSockets."
              badge="Phase 4–5 Target"
              cardTitle="Phaser 3 Canvas Container"
              summary="The isolated Phaser 3 game canvas and React event bridge will mount here once the backend foundation and authentication flows are in place."
              plannedCapabilities={[
                'Pixel-art office tilemap & collision zones',
                'Customizable employee avatar sprites',
                'Real-time multiplayer movement sync',
                'Proximity chat & interactive room stations',
              ]}
              icon={<Gamepad2 className="h-5 w-5" />}
            />
          }
        />
        <Route
          path="/projects"
          element={
            <ModulePlaceholderPage
              title="Projects & Tasks"
              subtitle="Organization-scoped projects, Kanban task boards, comments, and activity tracking."
              badge="Phase 3 & 6 Target"
              cardTitle="Project & Kanban Workspace"
              summary="Project directories and drag-and-drop Kanban boards will connect to PostgreSQL APIs in Phases 3 and 6."
              plannedCapabilities={[
                'Multi-tenant organizations & team roles',
                'Drag-and-drop Kanban columns & priorities',
                'Task comments, deadlines & history logs',
                'Linked virtual office task kiosks',
              ]}
              icon={<FolderKanban className="h-5 w-5" />}
            />
          }
        />
        <Route
          path="/meetings"
          element={
            <ModulePlaceholderPage
              title="Meetings & Voice/Video"
              subtitle="WebRTC audio, video, and screen-sharing rooms orchestrated via LiveKit."
              badge="Phase 7 Target"
              cardTitle="LiveKit Meeting Room Hub"
              summary="Authenticated LiveKit room controls, participant tiles, and meeting recording/transcription workflows will be integrated here."
              plannedCapabilities={[
                '1:1 voice calls & group video rooms',
                'Screen sharing & device toggles',
                'Virtual meeting room occupancy sync',
                'Whisper speech-to-text transcripts',
              ]}
              icon={<Video className="h-5 w-5" />}
            />
          }
        />
        <Route
          path="/gamification"
          element={
            <ModulePlaceholderPage
              title="Achievements & XP"
              subtitle="Contribution-driven progression rewarding task delivery and milestone completions."
              badge="Phase 8 Target"
              cardTitle="Gamification & Avatar Rewards"
              summary="XP tracking, level milestones, and unlockable avatar cosmetics tied to verified project contributions will appear here."
              plannedCapabilities={[
                'Idempotent task-completion XP events',
                'Team contribution milestones',
                'Achievement badge gallery',
                'Unlockable avatar wardrobe items',
              ]}
              icon={<Trophy className="h-5 w-5" />}
            />
          }
        />
        <Route
          path="/ai"
          element={
            <ModulePlaceholderPage
              title="AI Project Assistant"
              subtitle="Provider-abstracted local AI powered by Ollama and faster-whisper."
              badge="Phase 9 Target"
              cardTitle="AI Workspace Copilot"
              summary="Context-aware project Q&A, draft task generation, meeting summarization, and risk analysis will be accessible here with user confirmation."
              plannedCapabilities={[
                'Project Q&A grounded in live tasks',
                'Draft task generation from briefs',
                'Meeting summaries & decision extraction',
                'Blocker & workload risk analysis',
              ]}
              icon={<Bot className="h-5 w-5" />}
            />
          }
        />
        <Route
          path="/settings"
          element={
            <ModulePlaceholderPage
              title="Account & Settings"
              subtitle="User authentication, profile preferences, and organization controls."
              badge="Phase 2 Target"
              cardTitle="Profile & Workspace Preferences"
              summary="JWT authentication, profile editing, password management, and avatar configuration controls will be implemented in Phase 2."
              plannedCapabilities={[
                'User registration & JWT login',
                'Profile & display preferences',
                'Password rotation & session logout',
                'Avatar appearance persistence',
              ]}
              icon={<Settings className="h-5 w-5" />}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
