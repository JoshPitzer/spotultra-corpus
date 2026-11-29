---
plane: Fabric
spotultra_id: "69"
operation_id: Gateways_CreateGateway
capability: gateways/gateways/create
method: POST
path: /v1/gateways
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 69 — Gateways_CreateGateway

## Spec source

`tools/sources/authoring/gateways/actions/gateways.json` — the operation located by `"x-spotultra-spotultra-id": "69"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateways.json` (spec record)

Creates a gateway. (`paths["/v1/gateways"]["post"].summary`)
Required Delegated Scopes: Gateway.ReadWrite.All (`paths["/v1/gateways"]["post"].description`)
429 Too Many Requests: "The service rate limit was exceeded. The server returns a Retry-After header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/gateways"]["post"].responses["429"].description`)
GatewayType enumeration: OnPremises - "The on-premises gateway." (`definitions["gateways.OnPremisesGateway"].properties.displayName.description`); OnPremisesPersonal - "The on-premises gateway (personal mode)." (`definitions["gateways.GatewayType"]["x-ms-enum"].values[1].description`); VirtualNetwork - "The virtual network gateway." (`definitions["gateways.VirtualNetworkGateway"].properties.displayName.description`); StreamingVirtualNetwork - "The streaming virtual network gateway." (`definitions["gateways.StreamingVirtualNetworkGateway"].properties.displayName.description`) Description: "The type of the gateway. Additional gateway types may be added over time." (`definitions["gateways.GatewayType"].description`)
ErrorResponse fields: errorCode, isRetriable ("When true, the request can be retried. Use the Retry-After response header to determine the delay, if available." (`definitions["common.ErrorResponse"].properties.isRetriable.description`)), message, moreDetails, relatedResource, requestId.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/gateways/create-gateway

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
POST https://api.fabric.microsoft.com/v1/gateways
Two request body shapes are accepted: `CreateStreamingVirtualNetworkGatewayRequest`, used for a streaming virtual network gateway, and `CreateVirtualNetworkGatewayRequest`.
CreateStreamingVirtualNetworkGatewayRequest requires: displayName (string, max length 200 characters), type (StreamingVirtualNetwork), virtualNetworkAzureResource (VirtualNetworkAzureResource, required).
`CreateVirtualNetworkGatewayRequest` required members: `capacityId` (uuid identifying the Fabric license capacity by its object ID), `displayName` (string of up to 200 characters), `inactivityMinutesBeforeSleep` (integer limited to 30, 60, 90, 120, 150, 240, 360, 480, 720 or 1440), `type` (`VirtualNetwork`) and `virtualNetworkAzureResource`. Member gateway sizing is optional and takes one of two mutually exclusive forms: a range set by `minMemberGatewayCount` and `maxMemberGatewayCount` together (integers from 1 to 9), or a fixed `numberOfMemberGateways` (integer from 1 to 9).
201 Created response returns a Gateway object, one of: OnPremisesGateway, OnPremisesGatewayPersonal, VirtualNetworkGateway, StreamingVirtualNetworkGateway.
Other status codes — common error codes: DuplicateGatewayName - The gateway name is already in use. InvalidCapacityState - The Capacity's state is invalid. InvalidCapacitySKU - The Capacity's SKU is invalid. PowerPlatformVirtualNetworkSubnetNotConfiguredForDelegation - The Power Platform virtual network is not configured for delegation.
Example request bodies and responses in the documentation only demonstrate creating StreamingVirtualNetwork and VirtualNetwork gateway types; no example is shown for creating OnPremises or OnPremisesPersonal gateways through this endpoint.

## Create request — gateway types and the virtual network wrapper

### Captured source

`gateways.CreateGatewayRequest` is this operation's own create request base; no other captured
operation reads it. Its `type` discriminator resolves to the shared four-value
`gateways.GatewayType`, but only two of those values name a create branch:
`gateways.CreateStreamingVirtualNetworkGatewayRequest` (`StreamingVirtualNetwork`) and
`gateways.CreateVirtualNetworkGatewayRequest` (`VirtualNetwork`). The create request therefore
carries its own closed two-value set, derived as enum allocation 304. The shared four-value
gateway type that the get and update operations read is separate.

Both captured create branches list `virtualNetworkAzureResource` in their own `required` arrays,
so the wrapper is required on every create this operation can compose. That captured fact is what
the derived `required_wrappers` rule states.

### Service behaviour

Microsoft refuses a `VirtualNetwork` create whose body lacks the wrapper with `400 InvalidInput` /
`InvalidParameter` — "The VirtualNetworkAzureResource field is required." That does not make each
of the wrapper's four children universally required, and none of them is promoted. The branch
member lists and their documented leaf requiredness are as captured.

### Boundary

`OnPremises` and `OnPremisesPersonal` remain gateway types on the get and update operations;
they are not create choices on this one. The Azure subscription, resource group, virtual network
and subnet are facts of the person's Azure tenant that live in Azure Resource Manager, off this
plane. They must be supplied and are never invented.
