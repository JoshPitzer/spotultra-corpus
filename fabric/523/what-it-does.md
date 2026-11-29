---
plane: Fabric
spotultra_id: "523"
operation_id: OneLakeSettings_GetSettings
capability: onelake/settings/get
method: GET
path: /v1/workspaces/{workspaceId}/onelake/settings
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 523 — OneLakeSettings_GetSettings

## Operation

GET `/v1/workspaces/{workspaceId}/onelake/settings` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation reads the current OneLake configuration settings for a single workspace, identified by its workspace ID in the URL. It is a plain read: it makes no changes to the workspace and takes no body or query parameters beyond the workspace ID.

The response reports three areas of OneLake configuration as they stand right now: diagnostic logging settings (whether OneLake diagnostic logs are enabled or disabled, and if enabled, which Lakehouse item they are being written to), any configured immutability policies (a scope, currently only diagnostic logs, and the retention period in days that has been set for it), and lifecycle management settings (the workspace's default OneLake storage access tier and whether a lifecycle policy is active). The lifecycle block is present only when lifecycle management has been enabled for the workspace; the immutability-policies list is present only when a policy has actually been configured.

Because this is a read of settings that were established by the three sibling operations in this spec file, it is the way to see the workspace's OneLake configuration as a single consolidated snapshot rather than inferring it from prior write calls.

## What it returns or changes

Nothing is changed. The response body (`GetOneLakeSettingsResponse`) contains: `diagnostics` (status Enabled/Disabled, plus a Lakehouse destination reference when enabled), `immutabilityPolicies` (an array of `{scope, retentionDays}` entries, omitted when none exist), and `lifecycle` (`defaultTier` — Hot, Cool, or Cold — and `policy` — Active or Inactive — omitted entirely when lifecycle management is not enabled for the workspace).

## Who can call it and at what scope

The read is scoped to the single workspace named by `workspaceId` in the path; it does not aggregate or compare across workspaces. The caller must hold the *admin* role on that workspace. The required delegated scope is `OneLake.Read.All` or `OneLake.ReadWrite.All`. Both user identities and service principal / managed identity callers are supported.

## Limitations

None stated beyond the standard 429 rate-limit response (with a `Retry-After` header) and the documented error codes `UnknownError`, `WorkspaceNotFound`, and `UserNotAuthorizedSourceWorkspace`.
