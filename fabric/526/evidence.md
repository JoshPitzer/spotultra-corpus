---
plane: Fabric
spotultra_id: "526"
operation_id: OneLakeSettings_ModifyImmutabilityPolicy
capability: onelake/settings/modify-immutability-policy
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 526 — OneLakeSettings_ModifyImmutabilityPolicy

## Spec source

`tools/sources/authoring/onelake/actions/settings.json` — the operation located by `"x-spotultra-spotultra-id": "526"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/onelake/actions/settings.json` (spec record)

"Create or update OneLake immutability settings. Set immutability policy for data stored in OneLake. Currently, this feature supports configuring a retention period specifically for diagnostic logs within a workspace, ensuring they remain unaltered once written." (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy"]["post"].description`)
"Permissions: The caller must have an *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy"]["post"].description`)
"Required Delegated Scopes: OneLake.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy"]["post"].description`)
"Limitations: Can be applied only if: The current workspace is storing diagnostic logs from other workspaces. There is already a retention period applied to the diagnostics logs in the workspace." (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy"]["post"].description`)
Response: `200 OK` — "Request completed successfully," (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy"]["post"].responses["200"].description`) no described body.
Error codes documented: `UserNotAuthorized` — "User must be an admin of the workspace to enable diagnostics settings." (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy"]["post"].responses.default.description`); `WorkspaceNotFound` — Workspace not found; `RetentionDaysReductionNotAllowed` — "Retention days cannot be reduced than what is already set." (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy"]["post"].responses.default.description`); `WorkspaceNotSupported` — "Workspace is not supported for setting diagnostic immutability policy." (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy"]["post"].responses.default.description`); `InternalServerError` — Other internal errors. A 429 response includes a `Retry-After` header.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-settings/modify-immutability-policy

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy`.
Request body (`ImmutabilityPolicyRequest`): `scope` (required, `ImmutabilityScope`) says what the immutability setting covers, and its only value today is `DiagnosticLogs`, which applies the immutability policy to diagnostic logs; `retentionDays` (required integer, minimum 1) is the number of retention days the action applies.
Example request (success): a body with the required `scope` string and the required integer `retentionDays` (minimum 1) returns 200 OK.
Example request (error case, reducing retention): the same body with a `retentionDays` lower than the one already set returns 400 with an error body carrying a top-level `errorCode` and `message` and a `moreDetails` array whose entry has the `errorCode` `RetentionDaysReductionNotAllowed` and a `relatedResource` with its `resourceType`, confirming retention days cannot be lowered once set.

The Get Settings documentation (https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-settings/get-settings) additionally shows the resulting state this operation sets: an `immutabilityPolicies` array entry carrying a `scope` string and an integer `retentionDays`.
