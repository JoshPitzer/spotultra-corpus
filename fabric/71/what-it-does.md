---
plane: Fabric
spotultra_id: "71"
operation_id: Gateways_GetGateway
capability: gateways/gateways/get
method: GET
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 71 — Gateways_GetGateway

## Operation

GET `/v1/gateways/{gatewayId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the details of a single gateway by its unique ID. A gateway is the bridge that lets Fabric reach data that lives outside the Fabric/Power BI cloud environment — on-premises databases and files, resources inside a virtual network, or streaming sources reachable only through a private network path. Rather than listing every gateway in the tenant, this call is a targeted lookup: supply the gateway's object ID and get back the current record for exactly that gateway.

The response shape depends on the gateway's type. A gateway can be OnPremises (a standard on-premises gateway, potentially with multiple cluster members), OnPremisesPersonal (an on-premises gateway running in personal mode), VirtualNetwork (a virtual network gateway), or StreamingVirtualNetwork (a virtual network gateway used for streaming sources). Every gateway type shares a minimum shape of an object ID and a type; each specific type then adds fields relevant to how that gateway operates.

Because gateway type is not always known in advance by the caller, this operation is the way to resolve a gateway ID into full details, including which category of gateway it is, before deciding how to act on it (for example, before creating or updating a connection through it).

## What it returns or changes

On success, the operation returns the gateway record matching the given ID. Fields present depend on the gateway's type. For an on-premises gateway, the response can include the display name, the public key used to encrypt credentials for connections, the installed gateway version, the number of member gateways in the cluster, the load balancing setting, and flags controlling whether cloud connections may refresh through the gateway and whether custom connectors are allowed. For a virtual network gateway, fields can include the display name, the underlying Fabric capacity, auto-sleep inactivity settings, minimum and maximum member gateway counts, and the associated Azure virtual network resource. Every gateway type returns at minimum its object ID and its type.

This is a read-only lookup: it does not modify the gateway or any tenant state. The only input besides authentication is the gatewayId path parameter, which selects which single gateway record is returned; there are no other parameters that alter the result.

## Who can call it and at what scope

Results are scoped to a single gateway, not the whole tenant: the caller must have permissions for that specific gateway to retrieve it. The call requires the delegated scope Gateway.Read.All or Gateway.ReadWrite.All. Supported callers are users, service principals, and managed identities.

## Limitations

The service enforces a rate limit; if it is exceeded, the response is HTTP 429 with a Retry-After header indicating how many seconds to wait before retrying. If the gateway ID does not correspond to an accessible gateway, the operation returns an error with code EntityNotFound. No pagination applies, since the call returns a single gateway. No preview/beta flag or plan restriction is stated in the source documentation.
