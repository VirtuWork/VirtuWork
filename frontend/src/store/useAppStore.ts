import { create } from 'zustand';
import type { PresenceStatus } from '../types/navigation';

interface AppState {
  sidebarCollapsed: boolean;
  mobileNavOpen: boolean;
  presenceStatus: PresenceStatus;
  toggleSidebar: () => void;
  setMobileNavOpen: (open: boolean) => void;
  setPresenceStatus: (status: PresenceStatus) => void;
}

export const useAppStore = create<AppState>((set) => ({
  sidebarCollapsed: false,
  mobileNavOpen: false,
  presenceStatus: 'available',
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
  setPresenceStatus: (status) => set({ presenceStatus: status }),
}));
