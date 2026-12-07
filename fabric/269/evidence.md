---
plane: Fabric
spotultra_id: "269"
operation_id: Staging_Update_Spark_Compute_(beta)
capability: spark/staging-spark-compute/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 269 — Staging_Update_Spark_Compute_(beta)

## Spec source

`tools/sources/authoring/spark/actions/staging-spark-compute.json` — the operation located by `"x-spotultra-spotultra-id": "269"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/staging-spark-compute.json` (spec record)

"Update environment staging spark compute. If you want to delete a spark property, set its value as null." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true"]["patch"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. This beta API will be deprecated on **March 31, 2027**, and replaced by a stable version, available [here](/rest/api/fabric/environment/staging/update-spark-compute). The new version introduces breaking changes and is not backward compatible." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true"]["patch"].description`) Callers must specify `true` for the `beta` query parameter.
Incompatible change introduced in the release version: "Request and response property `sparkProperties`'s type was changed from `object` to the list of `SparkProperty`." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true"]["patch"].description`)
Permissions: "Write permission for the environment item." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true"]["patch"].description`)
Required Delegated Scopes: "Item.ReadWrite.All or Environment.ReadWrite.All." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/staging/update-spark-compute(beta)

Deprecation notice: the `beta` query parameter currently defaults to `true`; setting it to `false` uses the stable release version; starting March 31, 2027 the default flips to `false`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Request body fields (from `UpdateEnvironmentSparkComputeRequestPreview`): `instancePool`, `driverCores`, `driverMemory` (free-form string), `executorCores`, `executorMemory` (free-form string), `dynamicExecutorAllocation`, `sparkProperties` (a plain object/dictionary — the dictionary-based contract is separately noted as due to be deprecated on January 31, 2026 — setting a property's value to null deletes it), and `runtimeVersion`.
Response schema on success is `EnvironmentSparkComputePreview`, reflecting the updated staged configuration.
A 429 response returns a `Retry-After` header indicating how long to wait before retrying.

## Upstream change

The spec copy was brought to `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+instancePool.maxClustersToHydrateLimit]`
- `response.variants[200].members[+instancePool.maxClustersToHydrateLimit]`

## Deprecation

The operation's description in the Fabric REST API specification (environment/swagger.json paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true"].patch, commit 3f8600f9, 2026-11-10) says this beta API will be deprecated on March 31, 2027 and replaced by a stable version; the corpus snapshot of August 2026 gave August 31, 2026. The released version is fabric/267 (Released twin at the same method and path; the deprecation notice links the released page.). Read again on 2026-12-06 at commit e2ebfafd (2026-12-01): the description still gives March 31, 2027 and links the same stable version.

- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/environment/swagger.json
- https://github.com/microsoft/fabric-rest-api-specs/blob/e2ebfafd2650b41017d85e5dbfa5cf15af96efd6/environment/swagger.json
