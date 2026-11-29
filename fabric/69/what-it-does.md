---
plane: Fabric
spotultra_id: "69"
operation_id: Gateways_CreateGateway
capability: gateways/gateways/create
method: POST
path: /v1/gateways
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 69 — Gateways_CreateGateway

## Operation

POST `/v1/gateways` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new gateway. The caller submits a request body whose required "type" field acts as a discriminator, selecting which kind of gateway to create; the gateway type enumeration includes OnPremises, OnPremisesPersonal, VirtualNetwork, and StreamingVirtualNetwork, with the platform noting that additional gateway types may be added over time.

Documented request shapes cover creating a virtual network gateway (specifying a Fabric capacity, a display name, an inactivity-before-sleep interval, and the member gateway count or range) and creating a streaming virtual network gateway (specifying a display name and the target Azure virtual network resource). Both request types point the new gateway at an Azure virtual network resource, identified by subscription ID, resource group name, virtual network name, and subnet name.

On success this operation brings a brand-new gateway resource into existence in the tenant; it does not modify or return an existing gateway, and it is distinct from operations that list, retrieve, update, restart, shut down, or delete gateways.

## What it returns or changes

A successful call returns the newly created gateway object, which includes at minimum its object ID (a uuid) and its type. Depending on the gateway type created, the returned object also carries type-specific fields such as display name, the associated Azure virtual network resource, the associated Fabric capacity ID, the inactivity-before-sleep setting, and the member gateway count settings.

The tenant state change is the addition of a new gateway resource that did not previously exist. Notable optional parameters on the virtual-network-gateway request shape are the member gateway count controls: numberOfMemberGateways sets a fixed count, while minMemberGatewayCount and maxMemberGatewayCount together set a range instead — the two approaches cannot be combined in the same request.

## Who can call it and at what scope

This operation creates a gateway resource in the tenant; per the spec, it requires the Gateway.ReadWrite.All delegated scope. It supports calls made as a user identity and as a service principal or managed identity. The spec does not state whether created gateways are visible tenant-wide or restricted to the creator beyond this permission requirement, so no broader scoping claim is made here.

## Limitations

The service enforces a rate limit: exceeding it returns a 429 response with a Retry-After header indicating how many seconds to wait before retrying. Creation can fail with errors tied to the underlying capacity or network configuration, including a duplicate gateway name, an invalid capacity state, an invalid capacity SKU, or a Power Platform virtual network subnet not configured for delegation. No pagination, preview/beta flag, or plan restriction is stated in the spec.
