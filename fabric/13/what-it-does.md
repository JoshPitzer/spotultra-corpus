---
plane: Fabric
spotultra_id: "13"
operation_id: CapacitySettings_UpdateSparkSettings_(beta)
capability: capacities/spark-settings/update
method: PATCH
path: /v1/capacities/{capacityId}/spark/settings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 13 — CapacitySettings_UpdateSparkSettings_(beta)

## Operation

PATCH `/v1/capacities/{capacityId}/spark/settings?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the capacity-wide Spark configuration settings for a given capacity — the toggles that govern how Spark behaves across every workspace attached to that capacity. It changes whether workspace admins can create their own custom Spark pools, whether the built-in starter pool is available in attached workspaces, and whether a single job can burst to use the maximum available VCores.

The caller supplies the capacity's ID as a required path parameter, the required `beta=true` query flag, and a request body containing the settings to change: `jobBurstSupport`, `workspaceCustomPoolsSupport`, and `workspaceStarterPoolStatus`.

## What it returns or changes

A successful call updates the capacity's stored Spark settings to match the submitted values and returns HTTP 200 with the resulting `CapacitySparkSettings` object. Each field is an `Enablement` value of `Enabled` or `Disabled`: `jobBurstSupport` decides whether the burst factor counts toward the VCore cap of a single job; `workspaceCustomPoolsSupport` governs custom Spark pools, which, while the setting is on, workspace admins can create and size to match the compute they need; `workspaceStarterPoolStatus` is the switch for disabling starter pools across this capacity's attached workspaces.

## Who can call it and at what scope

The caller must be a capacity admin. The change is scoped to the specific capacity named in the `capacityId` path parameter — it governs the workspaces attached to that one capacity, not the entire tenant. The required delegated scope is `Capacity.ReadWrite.All`. Supported identities are user accounts, service principals, and managed identities.

## Limitations

This API is part of a Beta release, provided for evaluation and development purposes only, and is not recommended for production use; callers must pass `beta=true` on every call. Exceeding the service rate limit returns HTTP 429 with a `Retry-After` header indicating how many seconds to wait before retrying.
