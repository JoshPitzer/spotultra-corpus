---
plane: Fabric
spotultra_id: "10"
operation_id: CustomPools_ListCapacityCustomPools_(beta)
capability: capacities/custom-pools/list
method: GET
path: /v1/capacities/{capacityId}/spark/pools?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 10 — CustomPools_ListCapacityCustomPools_(beta)

## Spec source

`tools/sources/authoring/capacities/actions/custom-pools.json` — the operation located by `"x-spotultra-spotultra-id": "10"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/custom-pools.json` (spec record)

"List custom pools." (`paths["/v1/capacities/{capacityId}/spark/pools?beta=true"]["get"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. When calling this API, callers must specify `true` as the value for the query parameter `beta`." (`paths["/v1/capacities/{capacityId}/spark/pools?beta=true"]["get"].description`)
Permissions: "The caller must be a capacity contributor or a capacity admin." (`paths["/v1/capacities/{capacityId}/spark/pools?beta=true"]["get"].description`)
Required Delegated Scopes: "Capacity.Read.All or Capacity.ReadWrite.All" (`paths["/v1/capacities/{capacityId}/spark/pools?beta=true"]["get"].description`)
URI parameters: `capacityId` (path, required, uuid); `beta` (query, required, boolean); `continuationToken` (query, optional, string) — "Continuation token. Used to get the next items in the list." (`paths["/v1/capacities/{capacityId}/spark/pools?beta=true"]["get"].parameters[2].description`)
Responses: 200 OK returns a `CustomPools` object; 429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return an `ErrorResponse` with common error code "UnknownError - An error occurred." (`paths["/v1/capacities/{capacityId}/spark/pools?beta=true"]["get"].responses.default.description`)
`CustomPools` fields: `value` (array of `CustomPool`), `continuationToken` (string — "The token for the next result set batch. If there are no more records, it's removed from the response." (`definitions["common.PaginatedResponse"].properties.continuationToken.description`)), `continuationUri` (string — "The URI of the next result set batch. If there are no more records, it's removed from the response." (`definitions["common.PaginatedResponse"].properties.continuationUri.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/custom-pools/list-capacity-custom-pools(beta)

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/capacities/{capacityId}/spark/pools?beta={beta}`, with an optional form adding `&continuationToken={continuationToken}`.
Two documented examples: a plain list call whose 200 response returns the pools in the `value` array, and a list-with-continuation example showing a response that also includes `continuationToken` and `continuationUri` when more records remain.
