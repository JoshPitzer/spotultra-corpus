---
plane: Fabric
spotultra_id: "524"
operation_id: OneLakeSettings_ModifyDefaultTier
capability: onelake/settings/modify-default-tier
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyDefaultTier
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 524 — OneLakeSettings_ModifyDefaultTier

## Operation

POST `/v1/workspaces/{workspaceId}/onelake/settings/modifyDefaultTier` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation sets the default OneLake storage access tier for a workspace, identified by its workspace ID in the URL. The default tier is the access tier — Hot, Cool, or Cold — that OneLake applies to any file that has no explicitly set tier of its own. These tiers trade off storage cost against transaction (access) cost: Hot has the highest storage cost and lowest transaction cost; Cool has lower storage cost and higher transaction cost, with a 30-day minimum storage duration; Cold has the lowest storage cost and highest transaction cost, with a 60-day minimum storage duration.

Calling this operation moves every file in the workspace that does not already have an explicit tier set to the new default tier. The documentation is explicit that this movement can incur cost: "You will be billed for any transactions resulting from movement between tiers." This is a workspace-wide, not per-file, change — a single call re-tiers all untiered files in the workspace at once.

The new tier is supplied as a required query parameter, `defaultTier`, which accepts `Hot`, `Cool`, or `Cold` (the documentation notes additional values may be added over time).

## What it returns or changes

Changes: the workspace's default OneLake access tier, and consequently the storage tier of every file in the workspace that does not carry its own explicit tier setting — those files are moved to the new default tier, which can generate billable transactions.

Returns: on success, a body containing the `defaultTier` that was set, confirming the new value.

## Who can call it and at what scope

The effect is scoped to the single workspace named by `workspaceId` in the path; it does not affect other workspaces. The caller must hold the *admin* role on that workspace. The required delegated scope is `OneLake.ReadWrite.All`. Both user identities and service principal / managed identity callers are supported.

## Limitations

The documented error `LifecycleNotAllowedForMyWorkspace` indicates lifecycle settings, including the default tier, are not allowed on "My Workspace." Other documented errors: `EntityNotFound` (workspace not found), `InvalidInput` (invalid request input), and `UserNotAuthorizedForWorkspaceLifecycle` (caller lacks the required role). A 429 response includes a `Retry-After` header.
