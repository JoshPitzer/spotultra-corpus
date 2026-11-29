---
plane: Fabric
spotultra_id: "525"
operation_id: OneLakeSettings_ModifyDiagnostics
capability: onelake/settings/modify-diagnostics
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyDiagnostics
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 525 — OneLakeSettings_ModifyDiagnostics

## Spec source

`tools/sources/authoring/onelake/actions/settings.json` — the operation located by `"x-spotultra-spotultra-id": "525"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/onelake/actions/settings.json` (spec record)

"Enables or disables workspace OneLake diagnostic settings. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyDiagnostics"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyDiagnostics"]["post"].description`)
"Permissions: The caller must have an *admin* workspace role on the source workspace. The caller must have *contributor* or above workspace role on the destination workspace." (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyDiagnostics"]["post"].description`)
"Required Delegated Scopes: OneLake.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyDiagnostics"]["post"].description`)
Responses: `200 OK` — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyDiagnostics"]["post"].responses["200"].description`); `202 Accepted` — "Request accepted. Modify diagnostic settings is in progress." (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyDiagnostics"]["post"].responses["202"].description`), with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-settings/modify-diagnostics

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/onelake/settings/modifyDiagnostics`.
Request body fields: `status` (required string) — the diagnostic settings' status; `destination` (optional, `OneLakeDiagnosticSettingsDestinationInfo`, currently only `LakehouseOneLakeDiagnosticSettingsDestination`) — where OneLake diagnostic logs are kept, which can be omitted when disabling.
The Lakehouse destination object has `type: Lakehouse` and a `lakehouse` reference (by ID, currently the only supported reference type, or by variable) pointing at the destination lakehouse item and its workspace.
Error codes documented: `UnknownError`, `WorkspaceNotFound` — Source Workspace not found, `UserNotAuthorizedSourceWorkspace` — User is not authorized for the source workspace, `UserNotAuthorizedDestinationItem` — User is not authorized for the destination workspace, `DestinationWorkspaceNotFound` — Destination Workspace not found, `DestinationItemNotFound` — Destination item not found, `WorkspaceNotInSameCapacity` — Source and destination workspace not in same capacity, `SettingsNotAllowedOnWorkspace` — Diagnostic setting not allowed on workspace, `RequiredDestination` — Destination is required when enabling diagnostics for first time.
Example requests: enabling diagnostics with the required `status` and a Lakehouse `destination` (its `type` plus a `lakehouse` reference carrying `referenceType`, `itemId` and `workspaceId`); disabling diagnostics with `status` alone; removing the destination while keeping diagnostics disabled by sending `status` with a `destination` that carries only its `type`; replacing the destination with a different lakehouse while enabled.
