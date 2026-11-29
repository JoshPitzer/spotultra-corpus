---
plane: Fabric
spotultra_id: "449"
operation_id: Items_DeleteMirroredCatalog
capability: mirroring/mirrored-catalog/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 449 — Items_DeleteMirroredCatalog

## 1. Decommissioning a deprecated source connection

A team retires its Dremio Iceberg REST Catalog connection because the source system is being sunset. They delete the corresponding Mirrored Catalog item in Fabric so it no longer appears in the workspace or attempts to sync.

## 2. Cleaning up a misconfigured catalog

An engineer created a Mirrored Catalog with the wrong namespace scope and needs to start over. They delete the incorrectly configured item so a new one with the correct scope can be created without a naming conflict.

## 3. Workspace hygiene ahead of an audit

A workspace administrator reviewing item inventory finds a Mirrored Catalog that hasn't been used in months and is not referenced by any reports. They delete it to keep the workspace's item list current and reduce clutter.
