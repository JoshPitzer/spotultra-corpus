---
plane: PowerBI
spotultra_id: "197"
operation_id: Imports_GetImportInGroup
capability: semantic-models/imports/get
method: GET
path: /v1.0/myorg/groups/{groupId}/imports/{importId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 197 — Imports_GetImportInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/imports/{importId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation retrieves the current status and details of one specific import, identified by its `importId`, within a specific named workspace identified by `groupId`. Unlike listing all imports for a workspace, this is a targeted lookup for a single import the caller already knows the ID of — useful for polling an in-progress import until it completes, or for inspecting the details of one particular past import.

## What it returns or changes

Returns a single `Import` object: `id`, `name`, `importState` (`Publishing`, `Succeeded`, or `Failed`), `createdDateTime`, `updatedDateTime`, the resulting `reports` and `datasets` (empty arrays while still publishing or if it failed), and `error` details (`code` and a `details` array) when the import failed. The documentation's examples show a completed import with populated `datasets`/`reports`, a failed import with an error code such as `DMTS_PowerBIDataMovementUserDatasourceExceededLimit`, and an in-progress import with `importState` of `Publishing` and empty `datasets`/`reports`. Read-only; nothing changes.

## Who can call it and at what scope

Scoped to one specific import within the workspace identified by `groupId` — not the workspace's full import history, not tenant-wide. Per the documentation, it can be called by a service principal profile. Requires the `Dataset.ReadWrite.All` or `Dataset.Read.All` delegated scope.

## Limitations

None stated beyond the required scope.
