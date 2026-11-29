---
plane: Fabric
spotultra_id: "455"
operation_id: Monitoring_Tables_Mirroring_Status_(beta)
capability: mirroring/mirrored-catalog/tables-mirroring-status
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/tablesMirroringStatus?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 455 — Monitoring_Tables_Mirroring_Status_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/tablesMirroringStatus?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Retired: Microsoft no longer publishes this operation. Use fabric/781 (`Monitoring_ListTablesMirroringStatus`) instead.

## What it returns or changes

Nothing to rely on. The contract is kept as the record of the operation as Microsoft last published it, not as the description of a call that still works.

## Who can call it and at what scope

No one should call it: it is retired.

## Limitations

Retired. `evidence.md` says what Microsoft removed and where the operation was last published.
