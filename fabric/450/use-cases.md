---
plane: Fabric
spotultra_id: "450"
operation_id: Items_GetMirroredCatalog
capability: mirroring/mirrored-catalog/get
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 450 — Items_GetMirroredCatalog

## 1. Confirming a catalog's connection before troubleshooting

A support engineer is investigating a report that seems to be pulling stale data and wants to confirm which source connection and namespace scope the underlying Mirrored Catalog is configured with. Getting the specific item by ID surfaces its `connectionId` and `scope` directly.

## 2. Finding the SQL endpoint connection string

An analyst wants to connect a BI tool directly to a Mirrored Catalog's SQL analytics endpoint but needs its connection string. Getting the item returns `sqlEndpointProperties.connectionString` along with its provisioning status.

## 3. Verifying item metadata after an update

After renaming a Mirrored Catalog, an engineer wants to confirm the change took effect. Getting the item by ID returns its current `displayName` and `description`.
