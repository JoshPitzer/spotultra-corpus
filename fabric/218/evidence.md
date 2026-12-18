---
plane: Fabric
spotultra_id: "218"
operation_id: Items_UpdateDataflow
capability: dataflows/dataflows/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 218 — Items_UpdateDataflow

## Spec source

`tools/sources/authoring/dataflows/actions/dataflows.json` — the operation located by `"x-spotultra-spotultra-id": "218"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflows.json` (spec record)

Updates the properties of the specified Dataflow. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the dataflow. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}"]["patch"].description`)
Required Delegated Scopes: Dataflow.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataflows/{dataflowId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dataflow/items/update-dataflow

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataflows/{dataflowId}`.
URI parameters: `dataflowId` (path, required, string uuid) — the Dataflow ID; `workspaceId` (path, required, string uuid) — the workspace ID.
Request body (`UpdateDataflowRequest`): `description` (optional, string, max length 256 characters), `displayName` (optional, string — must follow naming rules for the item type).
Responses: `200 OK` returns the updated `Dataflow`; `429 Too Many Requests` returns `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error codes `ItemNotFound`, `InvalidRequest`.
Sample request supplies `displayName` and `description` together in a PATCH body against a workspace- and dataflow-scoped path, and the sample response returns the updated `Dataflow` object reflecting the new values — confirming this call updates the named item's own display name and description in place.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `dataflow.UpdateDataflowRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `dataflow/swagger.json` paths["/workspaces/{workspaceId}/dataflows/{dataflowId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
- `response.variants[200].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
