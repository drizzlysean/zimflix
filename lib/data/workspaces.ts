import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { getViewer } from '@/lib/auth/viewer';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { workspaceDefinition } from '@/lib/workspaces';
import type { WorkspaceKind, WorkspaceRole } from '@/lib/types/database';

export type ViewerWorkspace = {
  workspace_id: string;
  role: WorkspaceRole;
  status: string;
  workspaces: { slug: string; name: string; kind: WorkspaceKind } | null;
};

export const getViewerWorkspaces = cache(async (): Promise<{
  memberships: ViewerWorkspace[];
  error: string | null;
}> => {
  const viewer = await getViewer();
  if (!viewer.user) return { memberships: [], error: null };
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { memberships: [], error: null };

  const { data, error } = await supabase
    .from('workspace_memberships')
    .select('workspace_id, role, status, workspaces(slug, name, kind)')
    .eq('user_id', viewer.user.id)
    .eq('status', 'active');

  if (error) return { memberships: [], error: error.message };
  return { memberships: (data ?? []) as unknown as ViewerWorkspace[], error: null };
});

export type WorkspaceGuard =
  | { state: 'ok'; role: WorkspaceRole; isAdmin: boolean }
  | { state: 'unconfigured' }
  | { state: 'forbidden'; reason: string };

/**
 * Server-side workspace guard. Access requires an active membership row;
 * selecting a role in onboarding never grants it.
 */
export async function requireWorkspace(
  slug: string,
  allowedRoles?: WorkspaceRole[],
): Promise<WorkspaceGuard> {
  const viewer = await getViewer();
  if (!viewer.configured) return { state: 'unconfigured' };
  const target = workspaceDefinition(slug)?.href ?? '/home';
  if (!viewer.user) redirect(`/login?next=${encodeURIComponent(target)}`);

  const { memberships, error } = await getViewerWorkspaces();
  if (error) return { state: 'forbidden', reason: 'The workspace service could not be reached.' };
  const membership = memberships.find((item) => item.workspaces?.slug === slug);
  if (!membership) return { state: 'forbidden', reason: `You do not have an active ${slug} workspace membership.` };
  if (allowedRoles && !allowedRoles.includes(membership.role) && !viewer.isAdmin) {
    return { state: 'forbidden', reason: `Your workspace role (${membership.role}) does not grant this area.` };
  }
  return { state: 'ok', role: membership.role, isAdmin: viewer.isAdmin };
}
