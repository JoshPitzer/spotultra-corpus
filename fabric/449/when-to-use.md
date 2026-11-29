---
plane: Fabric
spotultra_id: "449"
operation_id: Items_DeleteMirroredCatalog
capability: mirroring/mirrored-catalog/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 449 — Items_DeleteMirroredCatalog

## Use this when

- Someone wants to permanently remove a Mirrored Catalog item that is no longer needed from a workspace.
- Someone is decommissioning a connection to an Iceberg REST Catalog source and wants the corresponding Fabric mirror cleaned up.
- Someone created a Mirrored Catalog by mistake or with the wrong configuration and wants it removed so a corrected one can be created in its place.
- Someone is cleaning up a workspace ahead of an audit and wants to remove Mirrored Catalog items that are unused or deprecated.
- Someone wants to stop a mirrored catalog's auto-provisioned SQL analytics endpoint from being reachable, by removing the item it belongs to.
