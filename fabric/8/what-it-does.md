---
plane: Fabric
spotultra_id: "8"
operation_id: CustomPools_GetCapacityCustomPool_(beta)
capability: capacities/custom-pools/get
method: GET
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 8 — CustomPools_GetCapacityCustomPool_(beta)

## Operation

GET `/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full definition of a single capacity-level Spark custom pool, identified by its `poolId` within a given `capacityId`. A custom pool is a named Spark compute configuration — node family, node size, autoscale range, and dynamic executor allocation range — that a capacity makes available to the workspaces attached to it. This call reads that configuration without changing it.

The caller supplies the capacity's ID and the pool's ID as required path parameters, plus the required `beta=true` query flag since this API is in beta.

## What it returns or changes

Nothing is changed by this call. The response is the pool's full record: its `id` and `name`, its `type` (Workspace-level or Capacity-level pool), its `nodeFamily` and `nodeSize`, its `autoScale` settings (whether autoscale is enabled and its minimum/maximum node counts), and its `dynamicExecutorAllocation` settings (whether it's enabled and its minimum/maximum executor counts).

## Who can call it and at what scope

The caller must be a capacity contributor or a capacity admin. The read is scoped to the specific capacity and pool named in the request path, not tenant-wide. The required delegated scope is `Capacity.Read.All` or `Capacity.ReadWrite.All`. Supported identities are user accounts, service principals, and managed identities.

## Limitations

This API is part of a Beta release, provided for evaluation and development purposes only, and is not recommended for production use; callers must pass `beta=true` on every call. Exceeding the service rate limit returns HTTP 429 with a `Retry-After` header indicating how many seconds to wait before retrying.
