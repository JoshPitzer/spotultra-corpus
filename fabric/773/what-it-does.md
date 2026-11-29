---
plane: Fabric
spotultra_id: "773"
operation_id: Upgrade_ListReadiness
capability: dataflows/dataflows/list-gen1-upgrade-readiness
method: GET
path: /v1/workspaces/{workspaceId}/dataflows/gen1UpgradeReadinessResults
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 773 — Upgrade_ListReadiness

## Operation

GET `/v1/workspaces/{workspaceId}/dataflows/gen1UpgradeReadinessResults` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Assesses every Gen1 dataflow in a workspace and returns, for each one, a readiness verdict for upgrading it to Dataflow Gen2 together with the reasons behind it. Gen2 dataflows are left out.

## What it returns or changes

Returns 200 with a `value` array of results, each with the dataflow's `id`, `displayName`, `status` and `reasons`. `status` is `ReadyToMigrate` (expected to succeed without changes), `NeedsAttention` (expected to succeed, but follow-up changes may be needed or the upgrade may adjust the dataflow), `UpgradeUnavailable` (expected to fail until the reasons are resolved) or `Unknown` (the assessment could not be completed). The overall status is the most severe of the reasons. Each reason carries a `status`, a `code` such as `HasLinkedEntities`, `HasIncrementalRefresh`, `HasUnresolvedConnections` or `ExceedsGen2QueryLimit`, and a `message`; `reasons` is omitted for `ReadyToMigrate`. Nothing is changed. The list is paginated; `pageSize` (1 to 30) sets the page size.

## Who can call it and at what scope

The read is scoped to one workspace and covers all its Gen1 dataflows without filtering by owner. The caller must have a viewer or higher workspace role. Required delegated scopes: Dataflow.Read.All, Dataflow.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

Gen1 dataflow upgrade is in Preview. The operation always evaluates all Gen1 dataflows in the workspace and cannot select one; server-side filtering and sorting are not supported; `pageSize` must be between 1 and 30. `FeatureNotAvailable` is returned when the operation is not enabled for the tenant. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
