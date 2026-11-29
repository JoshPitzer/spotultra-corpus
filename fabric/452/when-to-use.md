---
plane: Fabric
spotultra_id: "452"
operation_id: Items_GetMirroredCatalogDefinition
capability: mirroring/mirrored-catalog/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 452 — Items_GetMirroredCatalogDefinition

## Use this when

- Someone wants to see exactly which tables a Mirrored Catalog is configured to mount from its source namespace scope.
- Someone needs to export a Mirrored Catalog's full mirroring configuration, for example to back it up or replicate it into another workspace.
- Someone wants to confirm the source type and connection ID a Mirrored Catalog is currently wired to before deciding whether to change them via an update.
- Someone is preparing a modified definition to submit through the update-definition operation and needs the current definition as a starting point.
- Someone wants to inspect the item's `.platform` metadata (display name, description) as recorded in its definition, for source-control or CI/CD purposes.
