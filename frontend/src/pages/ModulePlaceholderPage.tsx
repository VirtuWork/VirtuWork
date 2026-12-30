import type { ReactNode } from 'react';
import { ModulePlaceholderCard } from '../components/ModulePlaceholderCard';
import { PageHeader } from '../components/PageHeader';

interface ModulePlaceholderPageProps {
  title: string;
  subtitle: string;
  badge: string;
  cardTitle: string;
  summary: string;
  plannedCapabilities: string[];
  icon: ReactNode;
}

export function ModulePlaceholderPage({
  title,
  subtitle,
  badge,
  cardTitle,
  summary,
  plannedCapabilities,
  icon,
}: ModulePlaceholderPageProps) {
  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle={subtitle} badge={badge} />
      <ModulePlaceholderCard
        title={cardTitle}
        summary={summary}
        plannedCapabilities={plannedCapabilities}
        icon={icon}
      />
    </div>
  );
}
