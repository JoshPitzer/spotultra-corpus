---
plane: Fabric
spotultra_id: "451"
operation_id: Items_UpdateMirroredCatalog
capability: mirroring/mirrored-catalog/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 451 — Items_UpdateMirroredCatalog

## Use this when

- Someone wants to rename an existing Mirrored Catalog item to something more meaningful, without touching what it mirrors.
- Someone wants to update or add a description on a Mirrored Catalog item so its purpose is clearer to other workspace members.
- Someone is standardizing naming conventions across a workspace's items and needs to rename existing Mirrored Catalogs to match.
- Someone wants to correct a typo in a Mirrored Catalog's display name or description after it was created.
