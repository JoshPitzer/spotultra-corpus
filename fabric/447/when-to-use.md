---
plane: Fabric
spotultra_id: "447"
operation_id: Items_ListMirroredCatalogs
capability: mirroring/mirrored-catalog/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 447 — Items_ListMirroredCatalogs

## Use this when

- Someone wants to see every Mirrored Catalog item that exists in a given workspace.
- Someone is auditing a workspace to confirm which Iceberg REST Catalogs (for example, Dremio catalogs) have been mirrored into it.
- Someone needs the IDs of Mirrored Catalog items in a workspace before calling a get, update, delete, or definition operation against a specific one.
- Someone wants to check which mirrored catalogs are attached to a particular folder within a workspace.
- Someone is building an inventory of a workspace's items and wants the Mirrored Catalog items included, along with their source type, scope, and SQL endpoint provisioning status.
- Someone needs to page through a large workspace's mirrored catalogs using a continuation token.
