---
plane: Fabric
spotultra_id: "267"
operation_id: Staging_UpdateSparkCompute
capability: spark/staging-spark-compute/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 267 — Staging_UpdateSparkCompute

## Operation

PATCH `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the Spark compute configuration in the staging area of a specific Fabric environment item — it edits the pending, not-yet-published compute settings (instance pool, driver/executor sizing, dynamic executor allocation, Spark properties, and runtime version) for one environment identified by `workspaceId` and `environmentId`. It does not touch the environment's currently published compute settings; those change only when the staged configuration is later published.

Callers must call it with the `beta` query parameter set to `false` to reach this stable, release version of the operation. Fields omitted from the request body are left unchanged; a Spark property can be removed from the staged configuration by including it in the `sparkProperties` array with its value set to null.

## What it returns or changes

This call changes the environment's staged Spark compute configuration: any of `instancePool`, `driverCores`, `driverMemory`, `executorCores`, `executorMemory`, `dynamicExecutorAllocation`, `sparkProperties`, or `runtimeVersion` supplied in the request body are applied to the staging area. A successful call returns the resulting `EnvironmentSparkCompute` object reflecting the updated staged state. Notable fields: `driverCores`/`executorCores` must be one of 4, 8, 16, 32, or 64; `driverMemory`/`executorMemory` take a `CustomPoolMemory` enum value; setting a `sparkProperties` entry's value to null deletes that property from the staged configuration.

## Who can call it and at what scope

The change is scoped to the single environment item identified in the request, not to the whole workspace or tenant. The caller needs write permission for the environment item. The required delegated scopes are Item.ReadWrite.All or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is the release version of a capability whose beta counterpart is due to be deprecated on March 31, 2027; this stable version itself carries no deprecation notice. A 429 response includes a `Retry-After` header indicating how long to wait before retrying. This operation changes only the staged configuration; it does not publish the change to the environment's live, published state.
