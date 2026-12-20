# Workspace migration review

**Migration:** `supabase/migrations/202612200001_workspaces_and_roles.sql`
**Status:** Reviewed and authored. **Not applied** (Supabase dashboard session expired before execution).
**Compatibility ceiling:** mobile `7447878` does not reference these tables, so the change is additive for mobile.

## Review checklist

| Requirement | Review result |
|---|---|
| Existing users retain access | No existing table, row, policy or function is dropped or rewritten. Only new tables/indexes/function and five workspace definition rows are added. |
| Entertainment is the default workspace | The migration seeds the Entertainment workspace row. The website additionally renders Entertainment as the base switcher item for signed-in users without requiring a membership row. |
| Multiple memberships | `workspace_memberships` has `unique (workspace_id, user_id, role)`, so one user can hold multiple roles across multiple workspaces. |
| Student/teacher not self-authorising | `teacher_profiles` insert policy forces `verification_status = 'pending'`; verification columns are revoked from `authenticated`; workspace and organisation memberships have **no client write policies** and their DML is revoked. |
| Admin protected | `private.is_workspace_admin(uuid)` checks an active admin membership or `private.is_admin()`. It is SECURITY DEFINER with `search_path = ''` and EXECUTE granted only to `authenticated` (not `anon`). |
| RLS prevents escalation | RLS is enabled on all six new tables. Membership/verification writes are server-side only. Profile role and teacher verification fields remain client-unwritable from the earlier hardening. |
| Existing auth/waitlist intact | No changes to `auth`, `profiles`, `waitlist_signups`, their triggers or policies. |

## Notes

- Workspace membership is granted server-side (service role or reviewed admin operation). Selecting a role in a future onboarding UI must create only a pending request, never an active teacher/admin membership.
- `teacher_profiles` owners may edit headline, subjects, qualifications and institution; they cannot set verification fields.
- `organisations` are visible anonymously only when `is_verified` is true.
- The implicit Entertainment entry in the web switcher is a navigation convenience, not a database role grant.

## Exact remaining operation

1. Sign in to the Supabase dashboard.
2. Run the migration in a transaction through the SQL Editor.
3. Verify:
   - `select count(*) from public.workspaces;` → 5
   - all six new tables have `relrowsecurity = true`
   - anonymous REST reads of `workspaces` succeed, while `workspace_memberships`, `student_profiles` and `teacher_profiles` are denied
   - an authenticated QA user sees only their own membership rows
   - the QA user cannot insert a membership or change teacher verification fields
4. Record the verified results in this document.
