---
plane: Fabric
spotultra_id: "217"
operation_id: Items_GetDataflow
capability: dataflows/dataflows/get
method: GET
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 217 — Items_GetDataflow

## Spec source

`tools/sources/authoring/dataflows/actions/dataflows.json` — the operation located by `"x-spotultra-spotultra-id": "217"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflows.json` (spec record)

Returns properties of the specified Dataflow. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the dataflow. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}"]["get"].description`)
Required Delegated Scopes: Dataflow.Read.All or Dataflow.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dataflow/items/get-dataflow

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataflows/{dataflowId}`.
URI parameters: `dataflowId` (path, required, string uuid) — the Dataflow ID; `workspaceId` (path, required, string uuid) — the workspace ID.
Responses: `200 OK` returns `Dataflow`; `429 Too Many Requests` returns `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error code `ItemNotFound`.
Sample response returns a single `Dataflow` object with `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel` — confirming this returns the properties of exactly one named Dataflow item.

## Upstream change

The spec copy was brought to `dataflow/swagger.json` paths["/workspaces/{workspaceId}/dataflows/{dataflowId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
- `response.variants[200].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
