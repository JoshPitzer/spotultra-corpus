---
plane: Fabric
spotultra_id: "7"
operation_id: CustomPools_DeleteCapacityCustomPool_(beta)
capability: capacities/custom-pools/delete
method: DELETE
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 7 — CustomPools_DeleteCapacityCustomPool_(beta)

## Operation

DELETE `/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently removes a capacity-level Spark custom pool. A custom pool is a named compute configuration — node family, node size, autoscale range, and dynamic executor allocation range — that governs how Spark jobs are executed. A "Capacity" type custom pool (as opposed to a "Workspace" type pool) is defined at the capacity level and made available across the workspaces attached to that capacity.

Calling this operation identifies the target capacity by `capacityId` and the target pool by `poolId`, both required path parameters, along with the required `beta=true` query flag since this API is in beta. Once deleted, the pool and its compute configuration no longer exist and can no longer be assigned to Spark jobs.

## What it returns or changes

A successful call returns HTTP 200 with no response body — the operation state before and after is simply "pool exists" versus "pool no longer exists." There are no optional parameters that alter behavior beyond the required `beta` flag.

## Who can call it and at what scope

The caller must be a capacity admin. The effect is scoped to the specific capacity named in the `capacityId` path parameter and the specific pool named in `poolId` — it removes one pool's definition, not tenant-wide state. The required delegated scope is `Capacity.ReadWrite.All`. Supported identities are user accounts, service principals, and managed identities.

## Limitations

This API is part of a Beta release, provided for evaluation and development purposes only, and is not recommended for production use; callers must pass `beta=true` on every call. Exceeding the service rate limit returns HTTP 429 with a `Retry-After` header indicating how many seconds to wait before retrying.
