---
plane: Fabric
spotultra_id: "450"
operation_id: Items_GetMirroredCatalog
capability: mirroring/mirrored-catalog/get
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 450 — Items_GetMirroredCatalog

## Use this when

- Someone already knows a Mirrored Catalog's ID and wants to check its display name, description, or source connection.
- Someone wants to confirm which namespace scope a specific Mirrored Catalog is configured to mirror.
- Someone wants to see the OneLake path where a specific Mirrored Catalog's tables land.
- Someone wants to check the provisioning status and connection string of a specific Mirrored Catalog's auto-generated SQL analytics endpoint.
- Someone is verifying a Mirrored Catalog's current source type and connection ID before deciding whether to update its definition.
