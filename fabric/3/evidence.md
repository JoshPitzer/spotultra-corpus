---
plane: Fabric
spotultra_id: "3"
operation_id: Capacities_GetCapacity
capability: capacities/capacities/get
method: GET
path: /v1/capacities/{capacityId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 3 — Capacities_GetCapacity

## Spec source

`tools/sources/authoring/capacities/actions/capacities.json` — the operation located by `"x-spotultra-spotultra-id": "3"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/capacities.json` (spec record)

"Returns specified capacity information." (`paths["/v1/capacities/{capacityId}"]["get"].summary`)
Permissions: "The caller must have *administrator* or *contributor* permissions on the capacity." (`paths["/v1/capacities/{capacityId}"]["get"].description`)
Required Delegated Scopes: Capacity.Read.All or Capacity.ReadWrite.All. (`paths["/v1/capacities/{capacityId}"]["get"].description`)
URI parameter: `capacityId` — path, required, string (uuid), "The capacity ID." (`paths["/v1/capacities/{capacityId}"]["get"].parameters[0].description`)
429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/capacities/{capacityId}"]["get"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/capacities/get-capacity

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/capacities/{capacityId}`.
Response 200 returns a `Capacity` object (`id`, `displayName`, `sku`, `region`, `state`).

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/capacities/{capacityId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+azureResourceId]`
