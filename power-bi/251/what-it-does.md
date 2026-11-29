---
plane: PowerBI
spotultra_id: "251"
operation_id: Imports_GetImport
capability: semantic-models/imports/get
method: GET
path: /v1.0/myorg/imports/{importId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 251 — Imports_GetImport

## Operation

GET `/v1.0/myorg/imports/{importId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation retrieves the current status and details of one specific import, identified by its `importId`, within the caller's own My Workspace. It is a targeted lookup for a single known import — useful for polling an in-progress import until it completes, or inspecting the details of one particular past import — rather than listing everything in My Workspace.

## What it returns or changes

Returns a single `Import` object: `id`, `name`, `importState` (`Publishing`, `Succeeded`, or `Failed`), `createdDateTime`, `updatedDateTime`, the resulting `reports` and `datasets`, and `error` details when the import failed. The documentation's examples show a completed import with populated `datasets`/`reports`, a failed import with an error code such as `DMTS_PowerBIDataMovementUserDatasourceExceededLimit`, and an in-progress import with `importState` of `Publishing` and empty `datasets`/`reports`. Read-only.

## Who can call it and at what scope

Scoped to one specific import within the caller's own My Workspace — not the full import history, not tenant-wide. Requires the `Dataset.ReadWrite.All` or `Dataset.Read.All` delegated scope. Unlike the group-scoped sibling, the documentation for this My Workspace operation does not state a "Permissions" section describing service principal support.

## Limitations

None stated beyond the required scope.
