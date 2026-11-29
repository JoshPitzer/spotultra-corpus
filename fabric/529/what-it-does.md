---
plane: Fabric
spotultra_id: "529"
operation_id: Items_DeleteOntology
capability: ontologies/ontology/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 529 — Items_DeleteOntology

## Operation

DELETE `/v1/workspaces/{workspaceId}/ontologies/{ontologyId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one specific Ontology item, identified by its ID, from the specified workspace. By default, or when `hardDelete` is set to `false`, the item is soft-deleted if the Ontology item type supports soft deletion, meaning it may be recoverable rather than immediately and permanently gone. Setting the optional `hardDelete` query parameter to `true` instead permanently deletes the item, with no possibility of recovery.

## What it returns or changes

On success, the response is `200 OK` with no response body: the named ontology (and, on a hard delete, all recovery possibility for it) is removed from the workspace. This is a write: it removes tenant state rather than reading it.

## Who can call it and at what scope

The effect is scoped to the single ontology named in the path, within the workspace named in the path — not tenant-wide. The caller must have *write* permissions for the ontology item. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API is part of a Preview release. A `429` response includes a `Retry-After` header. Common error codes: `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable` (soft deletion not available), `UnsupportedItemType` (soft deletion not supported for this item type), `TenantSwitchDisabled` (soft deletion disabled by the tenant admin), `InvalidTargetItemStateForSoftDeletion`, and `InvalidParentItemStateForSoftDeletion`.
