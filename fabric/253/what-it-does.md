---
plane: Fabric
spotultra_id: "253"
operation_id: Published_Get_Spark_Compute_(beta)
capability: spark/published/get-spark-compute
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/sparkcompute?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 253 — Published_Get_Spark_Compute_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/environments/{environmentId}/sparkcompute?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the Spark compute configuration currently published to a specific Fabric environment item, using the beta (pre-release) response contract. Like the stable release version, it is scoped to one environment identified by `workspaceId` and `environmentId` and reflects the environment's published, live compute settings. Callers reach this beta contract by setting the `beta` query parameter to `true`. Microsoft documents these fields as deprecated: `sparkProperties` in the response (its dictionary form was deprecated on January 31, 2026, in favour of a list of key-value pairs; use fabric/252 (`Published_GetSparkCompute`) instead). Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027. Use fabric/252 (`Published_GetSparkCompute`) instead.

This beta API is explicitly provided "for evaluation and development purposes only" and "is not recommended for production use." It is scheduled for deprecation on March 31, 2027, at which point it is replaced by the stable release version, which changes the `sparkProperties` field from a plain object to a list of key-value entries — a breaking, non-backward-compatible change. The `beta` query parameter currently defaults to `true`, but that default will flip to `false` on the deprecation date, so callers relying on this beta shape must specify `beta=true` explicitly.

## What it returns or changes

The response is an `EnvironmentSparkComputePreview` object. It includes `instancePool`, `driverCores` and `executorCores`, `driverMemory` and `executorMemory` (each a free-form string rather than the stable version's constrained enum), `dynamicExecutorAllocation`, `sparkProperties` as a plain object/dictionary (itself separately due to be deprecated on January 31, 2026 in favor of a key-value list), and `runtimeVersion`. This is a read operation: it does not change any tenant, workspace, or environment state.

## Who can call it and at what scope

The result is scoped to the single environment item identified in the request, not to the whole workspace or tenant. The caller needs read permission for the environment item. The required delegated scopes are Item.Read.All, Item.ReadWrite.All, Environment.Read.All, or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This is a beta API "provided for evaluation and development purposes only" and "not recommended for production use." It is due to be deprecated on March 31, 2027 and replaced by a stable version that changes the `sparkProperties` field's type, introducing a breaking, non-backward-compatible change. Within this beta contract itself, the dictionary-based `sparkProperties` format is separately noted as due to be deprecated on January 31, 2026. A 429 response includes a `Retry-After` header indicating how long to wait before retrying.

Deprecated: Microsoft marks this operation as deprecated, to be retired on March 31, 2027. Use fabric/252 (`Published_GetSparkCompute`) instead.
