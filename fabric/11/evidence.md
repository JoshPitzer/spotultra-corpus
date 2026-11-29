---
plane: Fabric
spotultra_id: "11"
operation_id: CustomPools_CreateCapacityCustomPool_(beta)
capability: capacities/custom-pools/create
method: POST
path: /v1/capacities/{capacityId}/spark/pools?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 11 — CustomPools_CreateCapacityCustomPool_(beta)

## Spec source

`tools/sources/authoring/capacities/actions/custom-pools.json` — the operation located by `"x-spotultra-spotultra-id": "11"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/custom-pools.json` (spec record)

"Create custom pool." (`paths["/v1/capacities/{capacityId}/spark/pools?beta=true"]["post"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. When calling this API, callers must specify `true` as the value for the query parameter `beta`." (`paths["/v1/capacities/{capacityId}/spark/pools?beta=true"]["post"].description`)
Permissions: "The caller must be a capacity admin." (`paths["/v1/capacities/{capacityId}/spark/pools?beta=true"]["post"].description`)
Required Delegated Scopes: "Capacity.ReadWrite.All" (`paths["/v1/capacities/{capacityId}/spark/pools?beta=true"]["post"].description`)
Request body (`CreateCustomPoolRequest`, all fields required): `name` (string — "The name must be between 1 and 64 characters long and must contain only letters, numbers, dashes, underscores and spaces. Custom pool names must be unique within the workspace. \" (`definitions["spark.CreateCustomPoolRequest"].properties.name.description`)Starter Pool\" is a reserved custom pool name." (`definitions["spark.CreateCustomPoolRequest"].properties.name.description`)), `nodeFamily` (required), `nodeSize` (required), `autoScale` (required: `enabled`, `minNodeCount`, `maxNodeCount`), `dynamicExecutorAllocation` (required: `enabled`, `minExecutors`, `maxExecutors`).
Responses: 201 Created returns the new `CustomPool` object and a `Location` header — "The URL of the newly created pool." (`paths["/v1/capacities/{capacityId}/spark/pools?beta=true"]["post"].responses["201"].description`); 429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return an `ErrorResponse` with common error code "UnknownError - An error occurred." (`paths["/v1/capacities/{capacityId}/spark/pools?beta=true"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/custom-pools/create-capacity-custom-pool(beta)

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/capacities/{capacityId}/spark/pools?beta={beta}`
URI parameters: `capacityId` (path, required, uuid); `beta` (query, required, boolean).
Sample response returns status 201 with a `Location` header pointing at the new pool's URL and a body holding the created pool, including its `id` (uuid) and `type` (a `CustomPoolType` string, `Workspace` or `Capacity`).
