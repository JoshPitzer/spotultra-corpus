---
plane: Fabric
spotultra_id: "266"
operation_id: Staging_GetSparkCompute
capability: spark/staging-spark-compute/get
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 266 — Staging_GetSparkCompute

## Spec source

`tools/sources/authoring/spark/actions/staging-spark-compute.json` — the operation located by `"x-spotultra-spotultra-id": "266"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/staging-spark-compute.json` (spec record)

"Get environment staging spark compute." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false"]["get"].summary`)
"This API is a release version of a beta version due to be deprecated on March 31, 2027." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false"]["get"].description`) Callers must set the `beta` query parameter to `false`.
Permissions: "Read permission for the environment item." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false"]["get"].description`)
Required Delegated Scopes: "Item.Read.All or Item.ReadWrite.All or Environment.Read.All or Environment.ReadWrite.All." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/staging/get-spark-compute

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Response schema `EnvironmentSparkCompute` contains `instancePool`, `driverCores`, `driverMemory` (a `CustomPoolMemory` enum value), `executorCores`, `executorMemory` (a `CustomPoolMemory` enum value), `dynamicExecutorAllocation`, `sparkProperties` (an array of `SparkProperty` key/value entries), and `runtimeVersion`. `driverCores`/`executorCores` must be one of 4, 8, 16, 32, or 64.
No pagination is mentioned for this operation.
A 429 response returns a `Retry-After` header indicating how long to wait before retrying.

## Upstream change

The spec copy was brought to `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+instancePool.maxClustersToHydrateLimit]`
- `response.variants[200].members[+customLivePoolSupport]`
- `response.variants[200].members[+customLivePoolSettings.maxClustersToHydrate]`
- `response.variants[200].members[+customLivePoolSettings.clusterIdleTimeout]`
- `response.variants[200].members[+customLivePoolSettings.customLivePoolLifespan]`
