---
plane: Fabric
spotultra_id: "822"
operation_id: Upgrade_UpgradeDataflows
capability: dataflows/dataflows/upgrade-gen1
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/gen1Upgrade
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 822 — Upgrade_UpgradeDataflows

## Operation

POST `/v1/workspaces/{workspaceId}/dataflows/gen1Upgrade` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Upgrades a batch of Gen1 dataflows in a workspace to Dataflow Gen2 in place. Each successful upgrade keeps the dataflow's identifier and workspace, and the batch can partly succeed.

## What it returns or changes

The body carries `dataflows`, a list of 1 to 50 entries each with the `id` of a Gen1 dataflow in the workspace. The call can be long-running: it returns 200 with the result when processing finishes at once, or 202 while the upgrade is in progress, after which the result is fetched through the long-running operation APIs. The result has a `summary` (`totalCount`, `succeededCount`, `failedCount`) and a `migrations` row per dataflow with `dataflowId`, `dataflowName`, `ownerUserName` (the user name of the dataflow's owner), `targetDataflowName` (which may differ from the source name), `assessmentStatus`, `requiredActions` (left out when nothing is required), `migrationStatus` (`Succeeded`, `Failed` or `Unknown`), the time the migration ended and, for failures, `migrationError` with an `isRetriable` flag. Fabric sends the end time as `migrationEndTime`; the contract reads it under that name or the spec's `migrationEndDateTime`.

## Who can call it and at what scope

The change is scoped to the listed dataflows in one workspace. The caller must own each dataflow being upgraded or have the admin workspace role; this is checked per dataflow, and a dataflow the caller may not upgrade comes back as a failed row without failing the batch. Required delegated scopes: Dataflow.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

Gen1 dataflow upgrade is in Preview. Each request holds 1 to 50 dataflows from the specified workspace (`InvalidItemsCount` otherwise), and the body must not exceed 13 KiB (13,312 bytes) including whitespace. Upgrades run in place; cross-workspace targets are not supported. Cancellation is not supported. `FeatureNotAvailable` is returned when the operation is not enabled for the tenant. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
