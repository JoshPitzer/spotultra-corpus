---
plane: Fabric
spotultra_id: "527"
operation_id: Items_ListOntologies
capability: ontologies/ontology/list
method: GET
path: /v1/workspaces/{workspaceId}/ontologies
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 527 — Items_ListOntologies

## Spec source

`tools/sources/authoring/ontologies/actions/ontology.json` — the operation located by `"x-spotultra-spotultra-id": "527"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/ontology.json` (spec record)

Ontology item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/ontologies"]["get"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/ontologies"]["get"].description`)
Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/ontologies"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/ontologies"]["get"].description`)
`recursive`: Lists items in a folder and its nested folders, or just a folder only. True - all items in the folder and its nested folders are listed, False - only items in the folder are listed. The default value is true. (`paths["/v1/workspaces/{workspaceId}/ontologies"]["get"].parameters[1].description`)
`continuationToken`: a token for retrieving the next page of results. (`paths["/v1/workspaces/{workspaceId}/ontologies"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/ontology/items/list-ontologies

Returns a list of Ontologies from the specified workspace.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/ontologies`, with optional query parameters `recursive`, `rootFolderId`, and `continuationToken`.
`rootFolderId`: allows filtering items based on a specific root folder; if not provided, the workspace is used as the root folder.
Response `200 OK` returns an `Ontologies` object with a `value` array of `Ontology` objects, plus `continuationToken` and `continuationUri` for further pages.
Each `Ontology` object carries `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `InvalidItemType` — Invalid item type.

## Upstream change

The spec copy was brought to `ontology/swagger.json` paths["/workspaces/{workspaceId}/ontologies"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+properties.generation]`
- `response.variants[200].members[value].items.members[+logicalId]`
