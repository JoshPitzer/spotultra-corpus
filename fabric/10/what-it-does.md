---
plane: Fabric
spotultra_id: "10"
operation_id: CustomPools_ListCapacityCustomPools_(beta)
capability: capacities/custom-pools/list
method: GET
path: /v1/capacities/{capacityId}/spark/pools?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 10 — CustomPools_ListCapacityCustomPools_(beta)

## Operation

GET `/v1/capacities/{capacityId}/spark/pools?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation lists every capacity-level Spark custom pool defined on a given capacity. Each entry in the list is the same kind of record returned by the single-pool get operation: a named compute configuration with a node family, node size, autoscale range, and dynamic executor allocation range.

The caller supplies the capacity's ID as a required path parameter and the required `beta=true` query flag. An optional `continuationToken` query parameter can be supplied to fetch the next batch of results when the pool list spans multiple pages.

## What it returns or changes

Nothing is changed. The response is a `CustomPools` object containing a `value` array of `CustomPool` records — each with `id`, `name`, `type` (Workspace or Capacity level), `nodeFamily`, `nodeSize`, `autoScale`, and `dynamicExecutorAllocation`. When more pools remain beyond the current page, the response also includes a `continuationToken` and `continuationUri` for retrieving the next batch; both are omitted once there are no more records.

## Who can call it and at what scope

The caller must be a capacity contributor or a capacity admin. Results are scoped to the specific capacity named in the `capacityId` path parameter, not tenant-wide. The required delegated scope is `Capacity.Read.All` or `Capacity.ReadWrite.All`. Supported identities are user accounts, service principals, and managed identities.

## Limitations

This API is part of a Beta release, provided for evaluation and development purposes only, and is not recommended for production use; callers must pass `beta=true` on every call. Results are paginated via `continuationToken`/`continuationUri`. Exceeding the service rate limit returns HTTP 429 with a `Retry-After` header indicating how many seconds to wait before retrying.
