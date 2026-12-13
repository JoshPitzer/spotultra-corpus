---
plane: Fabric
spotultra_id: "874"
operation_id: UserPreference_GetUserPreference
capability: playbooks/playbook/get-user-preference
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/userPreference
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 874 — UserPreference_GetUserPreference

## Operation

GET `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/userPreference` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the calling identity's own preference for a Playbook: whether the Playbook takes part in the caller's Microsoft IQ agent-query context, resolved after defaults and certification policy, and whether the caller can change it.

## What it returns or changes

Returns 200 with `active` (true when the Playbook is part of the caller's agent-query context) and `lockState`, either `Unlocked` or `LockedByPolicy`. `ItemNotFound` is returned when the Playbook does not exist or the caller has no access to it.

## Who can call it and at what scope

The read is scoped to the calling identity and one Playbook; no parameter names another identity. The caller must have an effective User or Curator role on at least one section of the Playbook; no Fabric workspace or item role applies. Required delegated scope: Item.Read.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. Only the caller's own preference can be read. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
