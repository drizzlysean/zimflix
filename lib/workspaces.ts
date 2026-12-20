import type { WorkspaceKind } from '@/lib/types/database';

export type WorkspaceDefinition = {
  slug: string;
  name: string;
  kind: WorkspaceKind;
  href: string;
  description: string;
};

export const workspaceDefinitions: WorkspaceDefinition[] = [
  {
    slug: 'entertainment',
    name: 'Entertainment',
    kind: 'entertainment',
    href: '/home',
    description: 'Film, series, music, voices, sports and discovery.',
  },
  {
    slug: 'study',
    name: 'Study',
    kind: 'study',
    href: '/study',
    description: 'ZIMSEC and Cambridge learning pathways.',
  },
  {
    slug: 'teaching',
    name: 'Teaching',
    kind: 'teaching',
    href: '/teaching',
    description: 'Educator workspace for lessons and classes.',
  },
  {
    slug: 'creator',
    name: 'Creator Studio',
    kind: 'creator',
    href: '/creator',
    description: 'Creator profile, drafts and submissions.',
  },
  {
    slug: 'admin',
    name: 'Administration',
    kind: 'admin',
    href: '/admin',
    description: 'Moderation, catalogue and platform operations.',
  },
];

export function workspaceDefinition(slug: string) {
  return workspaceDefinitions.find((workspace) => workspace.slug === slug) ?? null;
}
