---
plane: Fabric
spotultra_id: "72"
operation_id: Gateways_UpdateGateway
capability: gateways/gateways/update
method: PATCH
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 72 — Gateways_UpdateGateway

## Operation

PATCH `/v1/gateways/{gatewayId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates an existing gateway identified by its ID. A gateway record already needs to exist — the call is given the gateway's unique identifier in the path and a request body describing the properties to change, and it modifies that one gateway in place. It does not create a new gateway and it does not remove one; it edits the settings of a gateway that is already registered in the tenant.

The request body must include the gateway's `type` (one of OnPremises, OnPremisesPersonal, VirtualNetwork, or StreamingVirtualNetwork), which selects which set of updatable properties applies. The only property documented for every gateway type is the gateway's display name, with a maximum length of 200 characters. Depending on the gateway's type, Microsoft's published documentation for this operation also describes additional type-specific settings that can be adjusted in the same call — for example, load-balancing behavior and whether cloud connections or custom connectors are allowed for an on-premises gateway, or the licensing capacity and member-gateway-count bounds for a virtual network gateway.

Because the update is issued by ID against a single, already-known gateway, the effect is scoped to exactly that one gateway — it does not touch any other gateway in the tenant.

## What it returns or changes

On success (200 OK) the operation returns the gateway's updated state, including its id and type, plus whatever other properties apply to that gateway type after the change (for example its display name and, where applicable, settings such as version, member-gateway count, or public key). The response reflects the values as they now stand on the gateway, not just the fields that were sent in the request.

The most notable optional parameter across every gateway type is `displayName` — the human-readable name shown for the gateway, capped at 200 characters. For gateway types that support it, the request can also alter operational settings (such as which connection types the gateway will service, or the sizing bounds for a virtual network gateway's members) rather than just its display name.

## Who can call it and at what scope

This operation is scoped to a single gateway, not tenant-wide: the caller must have admin permission specifically for the gateway being updated, and the change only affects that one gateway's properties. It requires the delegated scope Gateway.ReadWrite.All. It supports calls made as a user, as well as calls made using a service principal or a managed identity.

## Limitations

The service enforces a rate limit; if it is exceeded, the response is 429 Too Many Requests with a `Retry-After` header (in seconds) indicating how long to wait before retrying. Errors return a common `ErrorResponse` shape (including an `isRetriable` flag) with `UnknownError` covering unspecified failure cases. No pagination, preview/beta flag, or plan restriction is stated for this operation.
