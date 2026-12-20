'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  ChevronDown,
  Clapperboard,
  GraduationCap,
  ShieldCheck,
  Video,
} from 'lucide-react';
import type { WorkspaceKind, WorkspaceRole } from '@/lib/types/database';
import { workspaceDefinition } from '@/lib/workspaces';

export type WorkspaceSwitchItem = {
  slug: string;
  name: string;
  kind: WorkspaceKind;
  role: WorkspaceRole;
};

const icons = {
  entertainment: Clapperboard,
  study: GraduationCap,
  teaching: BookOpen,
  creator: Video,
  admin: ShieldCheck,
} as const;

function hrefFor(slug: string) {
  return workspaceDefinition(slug)?.href ?? '/home';
}

export function WorkspaceSwitcher({ workspaces }: { workspaces: WorkspaceSwitchItem[] }) {
  const pathname = usePathname();
  if (workspaces.length === 0) return null;

  const current =
    workspaces.find((workspace) => {
      const href = hrefFor(workspace.slug);
      return pathname === href || pathname.startsWith(`${href}/`);
    }) ?? workspaces[0];
  const CurrentIcon = icons[current.kind];

  return (
    <details className="menu-popover workspace-switcher">
      <summary
        className="workspace-switcher-trigger"
        aria-label={`Workspace: ${current.name}. Switch workspace`}
      >
        <span className="workspace-switcher-mark">
          <CurrentIcon size={16} aria-hidden="true" />
        </span>
        <span className="workspace-switcher-copy">
          <small>Workspace</small>
          <b>{current.name}</b>
        </span>
        <ChevronDown size={13} aria-hidden="true" />
      </summary>
      <div className="menu-panel" role="group" aria-label="Switch workspace">
        <span className="menu-panel-label">Your workspaces</span>
        {workspaces.map((workspace) => {
          const Icon = icons[workspace.kind];
          return (
            <Link
              key={workspace.slug}
              href={hrefFor(workspace.slug)}
              className={`menu-option ${workspace.slug === current.slug ? 'is-active' : ''}`}
              aria-current={workspace.slug === current.slug ? 'page' : undefined}
            >
              <Icon size={15} aria-hidden="true" />
              {workspace.name}
              <small>{workspace.role}</small>
            </Link>
          );
        })}
      </div>
    </details>
  );
}
