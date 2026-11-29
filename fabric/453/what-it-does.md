---
plane: Fabric
spotultra_id: "453"
operation_id: Monitoring_Mirroring_Status_(beta)
capability: mirroring/mirrored-catalog/mirroring-status
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/mirroringStatus?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 453 — Monitoring_Mirroring_Status_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/mirroringStatus?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Retired: Microsoft no longer publishes this operation. Use fabric/780 (`Monitoring_GetMirroringStatus`) instead.

## What it returns or changes

Nothing to rely on. The contract is kept as the record of the operation as Microsoft last published it, not as the description of a call that still works.

## Who can call it and at what scope

No one should call it: it is retired.

## Limitations

Retired. `evidence.md` says what Microsoft removed and where the operation was last published.
