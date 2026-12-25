---
plane: Fabric
spotultra_id: "215"
operation_id: Items_CreateDataflow
capability: dataflows/dataflows/create
method: POST
path: /v1/workspaces/{workspaceId}/dataflows
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 215 — Items_CreateDataflow

## Spec source

`tools/sources/authoring/dataflows/actions/dataflows.json` — the operation located by `"x-spotultra-spotultra-id": "215"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/dataflows/actions/dataflows.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/dataflows"]["post"].description`)
Required Delegated Scopes: Dataflow.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataflows"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/dataflow/items/create-dataflow

Creates a Dataflow in the specified workspace. This API supports long running operations (LRO). To create a Dataflow with a public definition, refer to the Dataflow definition article.
Limitations: to create a Dataflow the workspace must be on a supported Fabric capacity (see Microsoft Fabric license types).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataflows`.
URI parameters: `workspaceId` (path, required, string uuid) — the workspace ID.
Request body (`CreateDataflowRequest`): `displayName` (required, string — must follow naming rules for the item type), `definition` (optional, `DataflowDefinition` — the Dataflow public definition), `description` (optional, string, max length 256 characters), `folderId` (optional, string uuid — if not specified, the Dataflow is created with the workspace as its folder), `sensitivityLabelSettings` (optional, `SensitivityLabelSettings`).
Responses: `201 Created` returns the created `Dataflow`; `202 Accepted` indicates provisioning in progress and includes `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation; `429 Too Many Requests` returns `ErrorResponse` with a `Retry-After` header; other status codes return `ErrorResponse` with common error codes `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`.
Sample requests show both a minimal creation (`displayName` and `description` only) and a creation with a full public `definition` made of base64-encoded parts — confirming the definition is optional at creation time.

## Upstream change

The spec copy was brought to `dataflow/swagger.json` paths["/workspaces/{workspaceId}/dataflows"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
- `response.variants[201].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[201].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[201].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[201].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[201].discriminators`

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`, and no item was left. With `definition.format` left out, creates succeeded.
