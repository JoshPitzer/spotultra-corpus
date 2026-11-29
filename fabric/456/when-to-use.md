---
plane: Fabric
spotultra_id: "456"
operation_id: Items_UpdateMirroredCatalogDefinition
capability: mirroring/mirrored-catalog/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 456 — Items_UpdateMirroredCatalogDefinition

## Use this when

- Someone wants to add or remove specific mounted tables from an existing Mirrored Catalog's mirroring configuration.
- Someone wants to change the namespace scope that a Mirrored Catalog mirrors from its source Iceberg REST Catalog.
- Someone needs to push a corrected or updated definition after reviewing the catalog's current one.
- Someone is syncing a Mirrored Catalog's definition from source control and wants the item's mirroring configuration to match a definition file, including updating the item's display name and description from an included `.platform` file.
- Someone is programmatically re-applying a known-good definition to a Mirrored Catalog as part of an automated deployment process.
