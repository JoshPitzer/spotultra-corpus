---
plane: Fabric
spotultra_id: "269"
operation_id: Staging_Update_Spark_Compute_(beta)
capability: spark/staging-spark-compute/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 269 — Staging_Update_Spark_Compute_(beta)

## Operation

PATCH `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the Spark compute configuration in the staging area of a specific Fabric environment item, using the beta (pre-release) request/response contract. Like the stable release version, it edits the pending, not-yet-published compute settings (instance pool, driver/executor sizing, dynamic executor allocation, Spark properties, and runtime version) for one environment identified by `workspaceId` and `environmentId`, without touching the environment's currently published configuration. Callers reach this beta contract by setting the `beta` query parameter to `true`. Microsoft documents these fields as deprecated: `sparkProperties` in the request body and in the response (its dictionary form was deprecated on January 31, 2026, in favour of a list of key-value pairs; use fabric/267 (`Staging_UpdateSparkCompute`) instead). Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027. Use fabric/267 (`Staging_UpdateSparkCompute`) instead.

This beta API is explicitly provided "for evaluation and development purposes only" and "is not recommended for production use." It is scheduled for deprecation on March 31, 2027, at which point it is replaced by the stable release version, which changes the `sparkProperties` field from a plain object to a list of key-value entries in both the request and response — a breaking, non-backward-compatible change. Fields omitted from the request body are left unchanged; a Spark property can be removed from the staged configuration by including it in the `sparkProperties` object with its value set to null.

## What it returns or changes

This call changes the environment's staged Spark compute configuration: any of `instancePool`, `driverCores`, `driverMemory` (a free-form string), `executorCores`, `executorMemory` (a free-form string), `dynamicExecutorAllocation`, `sparkProperties` (a plain object/dictionary), or `runtimeVersion` supplied in the request body are applied to the staging area. A successful call returns the resulting `EnvironmentSparkComputePreview` object reflecting the updated staged state.

## Who can call it and at what scope

The change is scoped to the single environment item identified in the request, not to the whole workspace or tenant. The caller needs write permission for the environment item. The required delegated scopes are Item.ReadWrite.All or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a beta API "provided for evaluation and development purposes only" and "not recommended for production use." It is due to be deprecated on March 31, 2027 and replaced by a stable version that changes the `sparkProperties` field's type in both request and response, introducing a breaking, non-backward-compatible change. Within this beta contract itself, the dictionary-based `sparkProperties` format is separately noted as due to be deprecated on January 31, 2026. A 429 response includes a `Retry-After` header indicating how long to wait before retrying. This operation changes only the staged configuration; it does not publish the change to the environment's live, published state.

Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027. Use fabric/267 (`Staging_UpdateSparkCompute`) instead.
