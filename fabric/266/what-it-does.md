---
plane: Fabric
spotultra_id: "266"
operation_id: Staging_GetSparkCompute
capability: spark/staging-spark-compute/get
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 266 — Staging_GetSparkCompute

## Operation

GET `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the Spark compute configuration currently in the staging area of a specific Fabric environment item — the driver and executor sizing, pool assignment, dynamic allocation behavior, Spark properties, and runtime version that have been set as pending edits, awaiting publish. It is scoped to one environment identified by `workspaceId` and `environmentId`, and it reads the staged configuration specifically, not the configuration currently live in the environment's published state.

Callers must call it with the `beta` query parameter set to `false` to reach this stable, release version of the operation.

## What it returns or changes

The response is an `EnvironmentSparkCompute` object. It includes `instancePool` (the compute pool the staged configuration uses), `driverCores` and `executorCores` (each one of 4, 8, 16, 32, or 64), `driverMemory` and `executorMemory` (each a `CustomPoolMemory` enum value), `dynamicExecutorAllocation` settings, `sparkProperties` as an array of key/value entries, and `runtimeVersion`. This is a read operation: it does not change any tenant, workspace, or environment state.

## Who can call it and at what scope

The result is scoped to the single environment item identified in the request, not to the whole workspace or tenant. The caller needs read permission for the environment item. The required delegated scopes are Item.Read.All, Item.ReadWrite.All, Environment.Read.All, or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is the release version of a capability whose beta counterpart is due to be deprecated on March 31, 2027; this stable version itself carries no deprecation notice. A 429 response includes a `Retry-After` header indicating how long to wait before retrying. No pagination applies, since the response describes a single environment's staged compute configuration. No other rate limits or plan restrictions are stated.
