---
plane: Fabric
spotultra_id: "525"
operation_id: OneLakeSettings_ModifyDiagnostics
capability: onelake/settings/modify-diagnostics
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyDiagnostics
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 525 — OneLakeSettings_ModifyDiagnostics

## Operation

POST `/v1/workspaces/{workspaceId}/onelake/settings/modifyDiagnostics` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation enables or disables OneLake diagnostic logging for a workspace, identified by its workspace ID in the URL, and, when enabling, sets or changes the Lakehouse item that receives the diagnostic logs. "Diagnostics" here means OneLake's own activity logs for the workspace — the setting tracked by `diagnostics.status` (Enabled/Disabled) in the workspace's OneLake settings — not a general Azure Monitor or Log Analytics integration; the only supported log destination type documented is a Fabric Lakehouse item, referenced either by its ID or by a variable-library reference.

The request body carries a required `status` field (Enabled or Disabled) and, when enabling for the first time, a required `destination` object naming the target Lakehouse and the workspace it lives in. When disabling, the destination is not required. A destination can also be replaced (pointed at a different lakehouse) while diagnostics remain enabled, or removed while diagnostics are disabled.

This operation supports long-running operation (LRO) handling: rather than always completing synchronously, it can return `202 Accepted` with `Location` and `x-ms-operation-id` headers while the change to diagnostic settings is still in progress, alongside the synchronous `200 OK` completion path.

## What it returns or changes

Changes: whether OneLake diagnostic logging is turned on for the workspace, and, if turned on, which Lakehouse item (and which workspace it belongs to) the logs are written to.

Returns: on synchronous completion, `200 OK` with no described response body; if the operation is still processing, `202 Accepted` with headers to track the operation's progress and eventual result.

## Who can call it and at what scope

The effect targets the workspace named by `workspaceId` in the path (the "source workspace") and, when a destination is set, also involves a "destination workspace" holding the target Lakehouse — these may be different workspaces. The caller must hold the *admin* role on the source workspace and *contributor* or above on the destination workspace. The required delegated scope is `OneLake.ReadWrite.All`. Both user identities and service principal / managed identity callers are supported.

## Limitations

The documented error `WorkspaceNotInSameCapacity` indicates the source and destination workspaces must share the same capacity. `SettingsNotAllowedOnWorkspace` indicates diagnostic settings are not permitted on some workspaces. `RequiredDestination` indicates a destination must be supplied the first time diagnostics are enabled. Other documented errors: `WorkspaceNotFound` (source workspace), `UserNotAuthorizedSourceWorkspace`, `UserNotAuthorizedDestinationItem`, `DestinationWorkspaceNotFound`, `DestinationItemNotFound`. A 429 response includes a `Retry-After` header.
