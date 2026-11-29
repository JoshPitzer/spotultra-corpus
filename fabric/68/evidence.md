---
plane: Fabric
spotultra_id: "68"
operation_id: Gateways_ListGateways
capability: gateways/gateways/list
method: GET
path: /v1/gateways
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 68 — Gateways_ListGateways

## Spec source

`tools/sources/authoring/gateways/actions/gateways.json` — the operation located by `"x-spotultra-spotultra-id": "68"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateways.json` (spec record)

Returns a list of all gateways the user has permission for, including on-premises, on-premises (personal mode), and virtual network gateways. (`paths["/v1/gateways"]["get"].summary`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/list-gateways

Linked for reference. No text from this page is reproduced here.

## Permissions: The caller must have permissions for the gateway.

## Required Delegated Scopes: Gateway.Read.All or Gateway.ReadWrite.All

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.

Interface: `GET https://api.fabric.microsoft.com/v1/gateways`, with optional parameters: `GET https://api.fabric.microsoft.com/v1/gateways?continuationToken={continuationToken}`.

URI parameter: `continuationToken` (query, not required, string) — "A token for retrieving the next page of results."

Responses: 200 OK returns `ListGatewaysResponse`. 429 Too Many Requests returns `ErrorResponse` — "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." Other status codes return `ErrorResponse` with common error codes, including UnknownError - An error occurred.

`ListGatewaysResponse` fields: `continuationToken` — "The token for the next result set batch. If there are no more records, it's removed from the response."; `continuationUri` — "The URI of the next result set batch. If there are no more records, it's removed from the response."; `value` — "A list of gateways returned," typed as an array of gateway objects (OnPremisesGateway, OnPremisesGatewayPersonal, StreamingVirtualNetworkGateway, VirtualNetworkGateway).

`GatewayType` enumeration — "The type of the gateway. Additional gateway types may be added over time." Values: OnPremises — "The on-premises gateway."; OnPremisesPersonal — "The on-premises gateway (personal mode)."; VirtualNetwork — "The virtual network gateway."; StreamingVirtualNetwork — "The streaming virtual network gateway."

The sample response shows each gateway object carries at minimum an `id` (uuid) and `type`, with type-specific fields such as `displayName`, `publicKey`, `version`, `numberOfMemberGateways`, `loadBalancingSetting`, `capacityId`, and `virtualNetworkAzureResource` depending on the gateway type.
