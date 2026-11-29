---
plane: Fabric
spotultra_id: "520"
operation_id: OneLakeLifecyclePolicy_ExportPolicy
capability: onelake/lifecycle-policy/export
method: POST
path: /v1/workspaces/{workspaceId}/onelake/lifecycle/exportPolicy
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 520 — OneLakeLifecyclePolicy_ExportPolicy

## Spec source

`tools/sources/authoring/onelake/actions/lifecycle-policy.json` — the operation located by `"x-spotultra-spotultra-id": "520"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/onelake/actions/lifecycle-policy.json` (spec record)

"Exports the OneLake lifecycle management policy for a workspace. Returns the lifecycle management policy for a workspace." (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/exportPolicy"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/exportPolicy"]["post"].description`)
"A lifecycle policy is made up of rules, which are made up of filters, actions, and conditions. A prefixMatch of \" (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/exportPolicy"]["post"].description`)*/diagnosticLogs\" applies the rule to all diagnostic events routed to that workspace." (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/exportPolicy"]["post"].description`)
"OneLake supports the same lifecycle policy structure as Azure Storage lifecycle management, with the following exceptions: OneLake does not support the TierToArchive action. OneLake does not support the Delete action. OneLake does not support the blobIndexMatch filter." (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/exportPolicy"]["post"].description`)
Permissions: "The caller must have an *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/exportPolicy"]["post"].description`)
Required Delegated Scopes: OneLake.Read.All or OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/onelake/lifecycle/exportPolicy"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-lifecycle-policy/export-policy

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/onelake/lifecycle/exportPolicy`, with a single required path parameter `workspaceId` (uuid). No request body.
A 200 OK response is a `OneLakeWorkspaceLifecyclePolicyResponse` with two members: `properties`, an object holding the policy's properties in the same structure Azure Storage lifecycle management uses, and `type`, a string giving the ARM resource type that Azure Storage lifecycle management reports.
Sample 200 response returns `properties.lastModifiedTime`, `properties.policy.rules` (each rule with `name`, `enabled`, `type`, and a `definition` of `actions`/`filters`), and the top-level `type` string giving the ARM resource type.
429 response: the service rate limit was exceeded; `Retry-After` header returned.
Other documented error codes: `UnknownError`, `EntityNotFound` (workspace not found), `UserNotAuthorizedForWorkspaceLifecycle`, `LifecycleNotAllowedForMyWorkspace` (lifecycle settings are not allowed on My Workspace), `PolicyNotFound` (no lifecycle policy exists for this workspace).

This operation returns existing data with no request body and no documented state change, so it is classified as a read (`is_write: false`) despite using the POST verb — consistent with the corpus's treatment of other Fabric "get"-shaped POST operations (e.g. `Items_GetReflexDefinition`, `Items_GetReportDefinition`).

## Effect — non-mutating POST

This operation exports the stored OneLake lifecycle policy and returns it. It reports on state
the service already holds, and no request member it accepts changes stored state. Its POST verb,
and any long-running-operation lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
