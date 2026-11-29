---
plane: Fabric
spotultra_id: "454"
operation_id: Refresh_Refresh_Catalog_Metadata_(beta)
capability: mirroring/mirrored-catalog/refresh-catalog-metadata
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/refreshCatalogMetadata?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 454 — Refresh_Refresh_Catalog_Metadata_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/refreshCatalogMetadata?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Retired: Microsoft no longer publishes this operation. Use fabric/828 (`Refresh_RefreshCatalogMetadata`) instead.

## What it returns or changes

Nothing to rely on. The contract is kept as the record of the operation as Microsoft last published it, not as the description of a call that still works.

## Who can call it and at what scope

No one should call it: it is retired.

## Limitations

Retired. `evidence.md` says what Microsoft removed and where the operation was last published.
