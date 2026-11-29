---
plane: Fabric
spotultra_id: "214"
operation_id: Items_ListDataflows
capability: dataflows/dataflows/list
method: GET
path: /v1/workspaces/{workspaceId}/dataflows
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 214 — Items_ListDataflows

## Spec source

`tools/sources/authoring/dataflows/actions/dataflows.json` — the operation located by `"x-spotultra-spotultra-id": "214"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflows.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/dataflows"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataflows"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dataflow/items/list-dataflows

Returns a list of Dataflows from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataflows`, with optional parameters `recursive`, `rootFolderId`, `continuationToken`.
URI parameters: `workspaceId` (path, required, string uuid) identifies the workspace. The three query parameters are optional: `continuationToken` (string) fetches the next page of results; `recursive` (boolean, default `true`) includes nested folders when `true` and limits the listing to the folder itself when `false`; `rootFolderId` (string uuid) restricts the items to one root folder, with the workspace itself used as the root when it is omitted.
Responses: `200 OK` returns `Dataflows`; `429 Too Many Requests` returns `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error code `InvalidItemType`.
Sample response shows a `value` array of `Dataflow` objects each with `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel` — confirming this is a list of Fabric Dataflow items scoped to the given workspace.
`Dataflows` definition includes `continuationToken` and `continuationUri` alongside the `value` array, confirming pagination support.

## Upstream change

The spec copy was brought to `dataflow/swagger.json` paths["/workspaces/{workspaceId}/dataflows"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[value].items.members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
