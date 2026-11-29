---
plane: Fabric
spotultra_id: "580"
operation_id: Items_ListSemanticModels
capability: semantic-models/semantic-model/list
method: GET
path: /v1/workspaces/{workspaceId}/semanticModels
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 580 — Items_ListSemanticModels

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "580"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/semanticModels"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/semanticModels"]["get"].description`)
`SemanticModel` fields: `id`, `displayName`, `description`, `type` (always `SemanticModel`, described elsewhere in the same document family as "PowerBI semantic model" (`definitions["common.ItemType"]["x-ms-enum"].values[2].description`)), `workspaceId`, `folderId`, `sensitivityLabel`, `tags`, `defaultIdentity`.

### https://learn.microsoft.com/en-us/rest/api/fabric/semanticmodel/items/list-semantic-models

Returns a list of semantic models from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/semanticModels`, with optional query parameters `recursive` (default true — lists items in a folder and nested folders, or the folder only), `rootFolderId` (filter to a specific root folder; the workspace is the root folder if not provided), and `continuationToken`.
Response `SemanticModels` object contains `value` (array of `SemanticModel`), `continuationToken`, and `continuationUri` (the latter two removed from the response once there are no more records).
429 Too Many Requests returns a `Retry-After` header indicating how long to wait before retrying.
Other documented error: `InvalidItemType` — invalid item type.

## Upstream change

The spec copy was brought to `semanticModel/swagger.json` paths["/workspaces/{workspaceId}/semanticModels"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
