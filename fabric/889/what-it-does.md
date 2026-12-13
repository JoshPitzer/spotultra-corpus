---
plane: Fabric
spotultra_id: "889"
operation_id: UserPreference_UpdateUserPreference
capability: playbooks/playbook/update-user-preference
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/userPreference
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 889 — UserPreference_UpdateUserPreference

## Operation

PATCH `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/userPreference` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Sets the calling identity's own preference for whether a Playbook takes part in its Microsoft IQ agent-query context, and returns the resolved state after the change. Applying the same value again is idempotent. A certification policy can lock the preference.

## What it returns or changes

The body carries the required `active`: true includes the Playbook in the caller's agent-query context, false excludes it. Returns 200 with the resolved `active` and `lockState` (`Unlocked` or `LockedByPolicy`). Errors include `ItemNotFound` (the Playbook does not exist or the caller has no access to it) and `UserPreferenceNotChangeable` (policy locks the preference).

## Who can call it and at what scope

The change is scoped to the calling identity and one Playbook; no parameter names another identity. The caller must have an effective User or Curator role on at least one section of the Playbook; no Fabric workspace or item role applies. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. Only the caller's own preference can be set, and not when policy locks it. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
