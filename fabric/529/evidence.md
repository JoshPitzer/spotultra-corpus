---
plane: Fabric
spotultra_id: "529"
operation_id: Items_DeleteOntology
capability: ontologies/ontology/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 529 — Items_DeleteOntology

## Spec source

`tools/sources/authoring/ontologies/actions/ontology.json` — the operation located by `"x-spotultra-spotultra-id": "529"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/ontology.json` (spec record)

Deletes the specified Ontology. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}"]["delete"].summary`)
Ontology item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}"]["delete"].description`)
Permissions: the caller must have *write* permissions for the ontology item. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/ontology/items/delete-ontology

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/ontologies/{ontologyId}`, with an optional `hardDelete` query parameter.
`hardDelete`: specifies whether to perform a hard delete. When set to `true`, the item is permanently deleted and cannot be recovered. When set to `false` or not specified, the item is soft-deleted if the item type supports it.
Response `200 OK`: request completed successfully.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `ItemNotFound` — the requested item was not found; `InsufficientWorkspaceRole` — user doesn't have sufficient workspace role; `FeatureNotAvailable` — the soft deletion feature isn't available; `UnsupportedItemType` — soft deletion isn't supported by the requested item type; `TenantSwitchDisabled` — soft deletion is disabled by the tenant admin; `InvalidTargetItemStateForSoftDeletion` — the item is in an invalid state for soft deletion; `InvalidParentItemStateForSoftDeletion` — the item's parent item isn't in an Active state.
Worked examples show both a plain `DELETE` (soft delete) and a `DELETE ...?hardDelete=True` (hard delete) request, each returning status code 200.
