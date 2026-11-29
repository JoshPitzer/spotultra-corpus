---
plane: Fabric
spotultra_id: "11"
operation_id: CustomPools_CreateCapacityCustomPool_(beta)
capability: capacities/custom-pools/create
method: POST
path: /v1/capacities/{capacityId}/spark/pools?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 11 — CustomPools_CreateCapacityCustomPool_(beta)

## Operation

POST `/v1/capacities/{capacityId}/spark/pools?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new capacity-level Spark custom pool on a given capacity. A custom pool defines a named Spark compute configuration — node family, node size, an autoscale range, and a dynamic executor allocation range — that becomes available to the workspaces attached to that capacity.

The caller supplies the capacity's ID as a required path parameter, the required `beta=true` query flag, and a request body specifying the new pool's `name`, `nodeFamily`, `nodeSize`, `autoScale`, and `dynamicExecutorAllocation` — all required fields.

## What it returns or changes

A successful call adds a new custom pool to the capacity and returns HTTP 201 with the created `CustomPool` object — its assigned `id`, `name`, `type` (set to Capacity for this operation), `nodeFamily`, `nodeSize`, `autoScale`, and `dynamicExecutorAllocation` — plus a `Location` response header giving the URL of the newly created pool. The pool's `name` must be 1–64 characters of letters, numbers, dashes, underscores, and spaces, unique within the workspace, and cannot be "Starter Pool," which is a reserved name.

## Who can call it and at what scope

The caller must be a capacity admin. The new pool is created within the specific capacity named in the `capacityId` path parameter, not tenant-wide. The required delegated scope is `Capacity.ReadWrite.All`. Supported identities are user accounts, service principals, and managed identities.

## Limitations

This API is part of a Beta release, provided for evaluation and development purposes only, and is not recommended for production use; callers must pass `beta=true` on every call. Exceeding the service rate limit returns HTTP 429 with a `Retry-After` header indicating how many seconds to wait before retrying.
