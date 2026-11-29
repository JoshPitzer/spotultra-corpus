---
plane: Fabric
spotultra_id: "828"
operation_id: Refresh_RefreshCatalogMetadata
capability: mirroring/mirrored-catalog/refresh-catalog-metadata
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/refreshCatalogMetadata
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 828 — Refresh_RefreshCatalogMetadata

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/refreshCatalogMetadata` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Starts a refresh of a MirroredCatalog item's metadata from its source Iceberg REST catalog, picking up namespace and table changes made at the source.

## What it returns or changes

This operation changes state: it synchronizes the mirrored catalog's namespaces and tables with the source. It takes no request body. It is long-running: a 200 response means the refresh finished, and a 202 response means it is still in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers for tracking the operation.

## Who can call it and at what scope

The call is scoped to one mirrored catalog in a workspace. The caller needs read and write permissions on the mirrored catalog. Delegated scope: Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

A 429 response carries a `Retry-After` header. The documented error `ItemNotFound` means the item was not found. This is the released version of the refresh; unlike its beta twin `fabric/454`, it needs no `beta` query parameter.
