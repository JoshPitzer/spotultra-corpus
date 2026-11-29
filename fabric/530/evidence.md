---
plane: Fabric
spotultra_id: "530"
operation_id: Items_GetOntology
capability: ontologies/ontology/get
method: GET
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 530 — Items_GetOntology

## Spec source

`tools/sources/authoring/ontologies/actions/ontology.json` — the operation located by `"x-spotultra-spotultra-id": "530"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/ontology.json` (spec record)

Ontology item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}"]["get"].description`)
Permissions: the caller must have *read* permissions for the ontology. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/ontology/items/get-ontology

Returns properties of the specified Ontology.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/ontologies/{ontologyId}`.
Response `200 OK` returns an `Ontology` object with `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `ontology/swagger.json` paths["/workspaces/{workspaceId}/ontologies/{ontologyId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+properties.generation]`
- `response.variants[200].members[+logicalId]`
