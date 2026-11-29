---
plane: Fabric
spotultra_id: "267"
operation_id: Staging_UpdateSparkCompute
capability: spark/staging-spark-compute/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 267 — Staging_UpdateSparkCompute

## Spec source

`tools/sources/authoring/spark/actions/staging-spark-compute.json` — the operation located by `"x-spotultra-spotultra-id": "267"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/staging-spark-compute.json` (spec record)

"Update environment staging spark compute. If you want to delete a spark property, set its value as null." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false"]["patch"].summary`)
"This API is a release version of a beta version due to be deprecated on March 31, 2027." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false"]["patch"].description`) Callers must set the `beta` query parameter to `false`.
Permissions: "Write permission for the environment item." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false"]["patch"].description`)
Required Delegated Scopes: "Item.ReadWrite.All or Environment.ReadWrite.All." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/staging/update-spark-compute

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Request body fields (from `UpdateEnvironmentSparkComputeRequest`): `instancePool`, `driverCores` (must be one of 4, 8, 16, 32, 64), `driverMemory` (`CustomPoolMemory` enum), `executorCores` (must be one of 4, 8, 16, 32, 64), `executorMemory` (`CustomPoolMemory` enum), `dynamicExecutorAllocation`, `sparkProperties` (array of `SparkProperty` key/value entries — setting a property's value to null deletes it), and `runtimeVersion`.
Response schema on success is `EnvironmentSparkCompute`, the same shape returned by the get operation, reflecting the updated staged configuration.
A 429 response returns a `Retry-After` header indicating how long to wait before retrying.

## Upstream change

The spec copy was brought to `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+instancePool.maxClustersToHydrateLimit]`
- `body.members[+customLivePoolSupport]`
- `body.members[+customLivePoolSettings.maxClustersToHydrate]`
- `body.members[+customLivePoolSettings.clusterIdleTimeout]`
- `body.members[+customLivePoolSettings.customLivePoolLifespan]`
- `response.variants[200].members[+instancePool.maxClustersToHydrateLimit]`
- `response.variants[200].members[+customLivePoolSupport]`
- `response.variants[200].members[+customLivePoolSettings.maxClustersToHydrate]`
- `response.variants[200].members[+customLivePoolSettings.clusterIdleTimeout]`
- `response.variants[200].members[+customLivePoolSettings.customLivePoolLifespan]`
