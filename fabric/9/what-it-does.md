---
plane: Fabric
spotultra_id: "9"
operation_id: CustomPools_UpdateCapacityCustomPool_(beta)
capability: capacities/custom-pools/update
method: PATCH
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 9 — CustomPools_UpdateCapacityCustomPool_(beta)

## Operation

PATCH `/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the configuration of an existing capacity-level Spark custom pool, identified by its `poolId` within a given `capacityId`. It changes the pool's own settings — it does not create a new pool or remove the existing one.

The caller supplies the capacity's ID and the pool's ID as required path parameters, the required `beta=true` query flag, and a request body containing the fields to change: `name`, `nodeFamily`, `nodeSize`, `autoScale`, and `dynamicExecutorAllocation`.

## What it returns or changes

A successful call changes the pool's stored configuration to match the submitted fields and returns HTTP 200 with the updated `CustomPool` object: its `id`, `name`, `type`, `nodeFamily`, `nodeSize`, `autoScale` (enabled flag plus minimum and maximum node counts), and `dynamicExecutorAllocation` (enabled flag plus minimum and maximum executors). The `name` field is constrained to 1–64 characters of letters, numbers, dashes, underscores, and spaces, must be unique within the workspace, and cannot be "Starter Pool," which is a reserved name.

## Who can call it and at what scope

The caller must be a capacity admin. The change is scoped to the specific capacity and pool named in the request path, not tenant-wide. The required delegated scope is `Capacity.ReadWrite.All`. Supported identities are user accounts, service principals, and managed identities.

## Limitations

This API is part of a Beta release, provided for evaluation and development purposes only, and is not recommended for production use; callers must pass `beta=true` on every call. Exceeding the service rate limit returns HTTP 429 with a `Retry-After` header indicating how many seconds to wait before retrying.
