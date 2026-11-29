---
plane: Fabric
spotultra_id: "8"
operation_id: CustomPools_GetCapacityCustomPool_(beta)
capability: capacities/custom-pools/get
method: GET
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 8 — CustomPools_GetCapacityCustomPool_(beta)

## Spec source

`tools/sources/authoring/capacities/actions/custom-pools.json` — the operation located by `"x-spotultra-spotultra-id": "8"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/custom-pools.json` (spec record)

"Get custom pool." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["get"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. When calling this API, callers must specify `true` as the value for the query parameter `beta`." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["get"].description`)
Permissions: "The caller must be a capacity contributor or a capacity admin." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["get"].description`)
Required Delegated Scopes: "Capacity.Read.All or Capacity.ReadWrite.All" (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["get"].description`)
URI parameters: `capacityId` (path, required, uuid) — "The capacity ID." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["get"].parameters[0].description`); `poolId` (path, required, uuid) — "The custom pool ID." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["get"].parameters[1].description`); `beta` (query, required, boolean) — "This required parameter must be set to `true` to access this API, which is currently in beta." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["get"].parameters[2].description`)
Responses: 200 OK returns a `CustomPool` object; 429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return an `ErrorResponse` with common error code "UnknownError - An error occurred." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["get"].responses.default.description`)
`CustomPool` fields: `id` (uuid), `name` (string), `type` (`CustomPoolType`: Workspace or Capacity — "Capacity level custom pool" (`definitions["spark_definitions.CustomPoolType"]["x-ms-enum"].values[1].description`)), `nodeFamily` (`NodeFamily`: MemoryOptimized), `nodeSize` (`NodeSize`: Small, Medium, Large, XLarge, XXLarge), `autoScale` (`enabled`, `minNodeCount`, `maxNodeCount`), `dynamicExecutorAllocation` (`enabled`, `minExecutors`, `maxExecutors`).

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/custom-pools/get-capacity-custom-pool(beta)

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/capacities/{capacityId}/spark/pools/{poolId}?beta={beta}`
Sample request: `GET https://api.fabric.microsoft.com/v1/capacities/{capacityId}/spark/pools/{poolId}?beta={beta}`; the 200 sample response returns the full pool object (`id`, `name`, `type`, `nodeFamily`, `nodeSize`, `autoScale`, `dynamicExecutorAllocation`), where `type` is a `CustomPoolType` string whose known values are `Workspace` and `Capacity` (an open set).
