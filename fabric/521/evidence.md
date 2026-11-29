---
plane: Fabric
spotultra_id: "521"
operation_id: OneLakeLifecyclePolicy_ImportPolicy
capability: onelake/lifecycle-policy/import
method: POST
path: /v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 521 — OneLakeLifecyclePolicy_ImportPolicy

## Spec source

`tools/sources/authoring/onelake/actions/lifecycle-policy.json` — the operation located by `"x-spotultra-spotultra-id": "521"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/onelake/actions/lifecycle-policy.json` (spec record)

"Imports a OneLake lifecycle management policy for a workspace. Creates or replaces the OneLake lifecycle management policy for a workspace." (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy"]["post"].description`)
"The policy must be sent in full as a complete replacement. To delete an existing policy, send a request with an empty rules array." (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy"]["post"].description`)
"In OneLake, lifecycle rules are scoped to the workspace. The prefixMatch filter starts at the item level, so prefixMatch values must begin with a valid item name or item ID (for example, \" (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy"]["post"].description`)MyLakehouse.Lakehouse/Files/data\"). Setting the prefixMatch to \" (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy"]["post"].description`)*/diagnosticLogs\" applies the rule to all diagnostic events routed to that workspace." (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy"]["post"].description`)
"OneLake supports the same lifecycle policy structure as Azure Storage lifecycle management, with the following exceptions: OneLake does not support the TierToArchive action. OneLake does not support the Delete action. OneLake does not support the blobIndexMatch filter." (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy"]["post"].description`)
Permissions: "The caller must have an *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy"]["post"].description`)
Required Delegated Scopes: OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy"]["post"].description`)
Limitations: "The `tierToArchive` action is not supported. The `delete` action is not supported. The `blobIndexMatch` filter is not supported." (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-lifecycle-policy/import-policy

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy`, with required path parameter `workspaceId` (uuid).
Request body (`ImportOneLakeWorkspaceLifecyclePolicyRequest`, required): `properties` (object, required) — the full lifecycle policy properties, structured like Azure Storage lifecycle management.
200 OK response schema is `OneLakeWorkspaceLifecyclePolicyResponse`: the saved `properties` (including `lastModifiedTime` and `policy.rules`) and `type` (the ARM resource type).
Examples confirm: sending the required `properties` object with an empty `policy.rules` array deletes the existing policy; sending one or more rules with `filters` (e.g. `blobTypes`, `prefixMatch`) and `actions` (e.g. `tierToCool`, `tierToCold`, `enableAutoTierToHotFromCool`) creates or replaces the policy with those rules.
429 response: the service rate limit was exceeded; `Retry-After` header returned.
Other documented error codes: `UnknownError`, `EntityNotFound` (workspace not found), `InvalidInput` (invalid request body), `UserNotAuthorizedForWorkspaceLifecycle`, `LifecycleNotAllowedForMyWorkspace`.
