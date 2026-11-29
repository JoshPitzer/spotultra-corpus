---
plane: Fabric
spotultra_id: "448"
operation_id: Items_CreateMirroredCatalog
capability: mirroring/mirrored-catalog/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 448 — Items_CreateMirroredCatalog

## Use this when

- Someone wants to start mirroring a Dremio Iceberg REST Catalog's namespaces and tables into a Fabric workspace's OneLake.
- Someone has an existing connection to an Iceberg REST Catalog source and wants to set up a new Fabric item that mirrors a chosen namespace scope from it.
- Someone wants specific tables from a source catalog's namespace mounted into Fabric, without copying the underlying data.
- Someone wants a new Mirrored Catalog item created with an auto-generated SQL analytics endpoint so the mirrored tables can be queried with T-SQL or used in Power BI Direct Lake reports.
- Someone is provisioning a Mirrored Catalog into a specific folder of a workspace rather than the workspace root.
- Someone wants the newly created catalog to automatically pick up future tables added to the selected source namespaces.
