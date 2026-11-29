---
plane: Fabric
spotultra_id: "9"
operation_id: CustomPools_UpdateCapacityCustomPool_(beta)
capability: capacities/custom-pools/update
method: PATCH
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 9 — CustomPools_UpdateCapacityCustomPool_(beta)

## Spec source

`tools/sources/authoring/capacities/actions/custom-pools.json` — the operation located by `"x-spotultra-spotultra-id": "9"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/custom-pools.json` (spec record)

"Update custom pool." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["patch"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. When calling this API, callers must specify `true` as the value for the query parameter `beta`." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["patch"].description`)
Permissions: "The caller must be a capacity admin." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["patch"].description`)
Required Delegated Scopes: "Capacity.ReadWrite.All" (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["patch"].description`)
Request body (`UpdateCustomPoolRequest`, all fields optional): `name` (string — "The name must be between 1 and 64 characters long and must contain only letters, numbers, dashes, underscores and spaces. Custom pool names must be unique within the workspace. \" (`definitions["spark.CreateCustomPoolRequest"].properties.name.description`)Starter Pool\" is a reserved custom pool name." (`definitions["spark.CreateCustomPoolRequest"].properties.name.description`)), `nodeFamily`, `nodeSize`, `autoScale` (`enabled`, `minNodeCount`, `maxNodeCount`), `dynamicExecutorAllocation` (`enabled`, `minExecutors`, `maxExecutors`).
Responses: 200 OK returns the updated `CustomPool` object; 429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return an `ErrorResponse` with common error code "UnknownError - An error occurred." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["patch"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/custom-pools/update-capacity-custom-pool(beta)

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/capacities/{capacityId}/spark/pools/{poolId}?beta={beta}`
URI parameters: `capacityId` (path, required, uuid); `poolId` (path, required, uuid); `beta` (query, required, boolean).
Sample request patches `name`, `nodeFamily`, `nodeSize`, `autoScale`, and `dynamicExecutorAllocation` together, all optional in the request body; the 200 sample response returns the full updated pool record, including its `type` (a `CustomPoolType` string, `Workspace` or `Capacity`).
