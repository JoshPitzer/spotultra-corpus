---
plane: Fabric
spotultra_id: "7"
operation_id: CustomPools_DeleteCapacityCustomPool_(beta)
capability: capacities/custom-pools/delete
method: DELETE
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 7 — CustomPools_DeleteCapacityCustomPool_(beta)

## Spec source

`tools/sources/authoring/capacities/actions/custom-pools.json` — the operation located by `"x-spotultra-spotultra-id": "7"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/custom-pools.json` (spec record)

"Delete custom pool." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["delete"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. When calling this API, callers must specify `true` as the value for the query parameter `beta`." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["delete"].description`)
Permissions: "The caller must be a capacity admin." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["delete"].description`)
Required Delegated Scopes: "Capacity.ReadWrite.All" (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["delete"].description`)
URI parameters: `capacityId` (path, required, uuid) — "The capacity ID." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["delete"].parameters[0].description`); `poolId` (path, required, uuid) — "The custom pool ID." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["delete"].parameters[1].description`); `beta` (query, required, boolean) — "This required parameter must be set to `true` to access this API, which is currently in beta." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["delete"].parameters[2].description`)
Responses: 200 OK — "Request completed successfully." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["delete"].responses["200"].description`) (no body); 429 Too Many Requests returns an `ErrorResponse` and a `Retry-After` header giving the seconds to wait before retrying; other status codes return an `ErrorResponse` with common error code "UnknownError - An error occurred." (`paths["/v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true"]["delete"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/custom-pools/delete-capacity-custom-pool(beta)

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/capacities/{capacityId}/spark/pools/{poolId}?beta={beta}`
Sample request: `DELETE https://api.fabric.microsoft.com/v1/capacities/{capacityId}/spark/pools/{poolId}?beta={beta}`, with both path parameters required uuids and `beta` a required boolean; sample response status code 200 with no body.
