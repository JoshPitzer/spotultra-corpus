---
plane: Fabric
spotultra_id: "12"
operation_id: CapacitySettings_GetSparkSettings_(beta)
capability: capacities/spark-settings/get
method: GET
path: /v1/capacities/{capacityId}/spark/settings?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 12 — CapacitySettings_GetSparkSettings_(beta)

## Operation

GET `/v1/capacities/{capacityId}/spark/settings?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the capacity-wide Spark configuration settings for a given capacity — the three tenant-defined toggles that control how Spark behaves across every workspace attached to that capacity: whether workspace admins can create their own custom Spark pools, whether the built-in starter pool is available in attached workspaces, and whether a single job can burst to use the maximum available VCores.

The caller supplies the capacity's ID as a required path parameter and the required `beta=true` query flag.

## What it returns or changes

Nothing is changed by this call. It returns a `CapacitySparkSettings` object holding three `Enablement` fields, each set to `Enabled` or `Disabled`. `workspaceCustomPoolsSupport` shows whether custom pools for Spark, each sized to whatever compute the admins require, can be created by workspace admins; `workspaceStarterPoolStatus` shows whether starter pools are switched off across this capacity's attached workspaces; and `jobBurstSupport` shows whether the burst factor counts toward the VCore cap of a single job.

## Who can call it and at what scope

The caller must be a capacity contributor or a capacity admin. The settings read are scoped to the specific capacity named in the `capacityId` path parameter — they govern the workspaces attached to that one capacity, not the entire tenant. The required delegated scope is `Capacity.Read.All` or `Capacity.ReadWrite.All`. Supported identities are user accounts, service principals, and managed identities.

## Limitations

This API is part of a Beta release, provided for evaluation and development purposes only, and is not recommended for production use; callers must pass `beta=true` on every call. Exceeding the service rate limit returns HTTP 429 with a `Retry-After` header indicating how many seconds to wait before retrying.
