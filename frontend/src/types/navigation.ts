export type PresenceStatus = 'available' | 'focus' | 'in_meeting' | 'away';

export interface NavItem {
  label: string;
  to: string;
  phaseLabel: string;
  description: string;
}
