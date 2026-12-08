---
plane: Fabric
spotultra_id: "705"
operation_id: Items_ListDatamarts
capability: datamarts/datamarts/list-datamarts
method: GET
path: /v1/workspaces/{workspaceId}/datamarts
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 705 — Items_ListDatamarts

## Operation

GET `/v1/workspaces/{workspaceId}/datamarts` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Retired: Microsoft no longer supports datamarts. Since 2025-11-01 they cannot be reached from workspaces, and since 2025-06-01 creating one creates a Fabric Warehouse instead. Use fabric/657 (`Items_ListWarehouses`) instead.

## What it returns or changes

Nothing to rely on. The contract is kept as the record of the operation as Microsoft last published it, not as the description of a call that still works.

## Who can call it and at what scope

No one should call it: it is retired.

## Limitations

Retired. `evidence.md` says what Microsoft retired and where the operation was last published.
