---
plane: Fabric
spotultra_id: "1"
operation_id: Capacities_ListCapacities
capability: capacities/capacities/list
method: GET
path: /v1/capacities
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 1 — Capacities_ListCapacities

## Spec source

`tools/sources/authoring/capacities/actions/capacities.json` — the operation located by `"x-spotultra-spotultra-id": "1"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/capacities.json` (spec record)

"Returns a list of capacities the principal can access (either administrator or a contributor). This API supports pagination." (`paths["/v1/capacities"]["get"].summary`, `paths["/v1/capacities"]["get"].description`)
Required Delegated Scopes: Capacity.Read.All or Capacity.ReadWrite.All. (`paths["/v1/capacities"]["get"].description`)
429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/capacities"]["get"].responses["429"].description`)
`CapacityState` enumeration: "A Capacity state. Additional capacity states may be added over time." (`definitions["platform.CapacityState"].description`) Values shown: Active ("The capacity is ready to use." (`definitions["Capacity"].properties.state["x-ms-enum"].values[1].description`)), Inactive ("The capacity can't be used." (`definitions["Capacity"].properties.state["x-ms-enum"].values[8].description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/capacities/list-capacities

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/capacities`, with an optional `continuationToken` query parameter for retrieving the next page of results.
Response 200 returns a `Capacities` object with a `value` array of `Capacity` objects (`id`, `displayName`, `sku`, `region`, `state`), plus `continuationToken`/`continuationUri` when more records remain.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/capacities"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+azureResourceId]`
