---
plane: Fabric
spotultra_id: "776"
operation_id: PoolActivations_ListPoolActivations
capability: spark/environment/list-pool-activations
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/poolActivations
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 776 — PoolActivations_ListPoolActivations

## Operation

GET `/v1/workspaces/{workspaceId}/environments/{environmentId}/poolActivations` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the pool activations recorded for one Fabric environment: the activation history of the custom live pool associated with that environment. Results can be paged and filtered by activation state.

Each activation is one run of the live pool job that pre-hydrates Spark clusters for the environment. The optional `filter` query parameter accepts a single expression of the form `state eq '<state>'`, where the state is `NotStarted`, `InProgress`, `Succeeded`, `Failed`, `Cancelled` or `Unknown`; the optional `pageSize` asks for a page size, which the server may lower or replace with its default.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has a `value` array of pool activations. Each entry carries the activation's `jobInstanceId`, `name`, `capacityId`, lifecycle `state`, the scheduled and actual start and end times (`scheduledStartDateTime`, `startDateTime`, `scheduledEndDateTime`, `endDateTime`, the last omitted while the activation is still running), `isRecurring`, `cancellationReason`, `jobType` and `runtimeVersion`, plus the live pool hydration settings in effect: `maxClustersToHydrate`, `clusterIdleTimeout` and `customLivePoolLifespan` (ISO 8601 durations). When more results remain, `continuationToken` and `continuationUri` point to the next page.

## Who can call it and at what scope

The call is scoped to one environment item in one workspace. The caller needs read permission on the environment item. Delegated scopes: Environment.Read.All, Environment.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The API is paginated. A 429 response carries a `Retry-After` header giving the wait in seconds. Documented errors include `SparkCoreBadWebRequest` for a malformed or unsupported filter expression and `SparkCoreItemNotFound` when the environment does not exist. No preview or beta status is stated.
