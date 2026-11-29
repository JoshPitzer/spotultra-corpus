---
plane: PowerBI
spotultra_id: "122"
operation_id: Gateways_GetGateway
capability: gateways/gateways/get
method: GET
path: /v1.0/myorg/gateways/{gatewayId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 122 — Gateways_GetGateway

## Spec source

`tools/sources/authoring/gateways/actions/gateways.json` — the operation located by `"x-spotultra-spotultra-id": "122"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateways.json` (spec record)

Returns the specified gateway. (`paths["/v1.0/myorg/gateways/{gatewayId}"]["get"].summary`)
Permissions: The user must have gateway admin permissions. (`paths["/v1.0/myorg/gateways/{gatewayId}"]["get"].description`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All (`paths["/v1.0/myorg/gateways/{gatewayId}"]["get"].description`)
Limitations: Virtual network (VNet) gateways aren't supported. (`paths["/v1.0/myorg/gateways/{gatewayId}"]["get"].description`)
`gatewayId`: "The gateway ID. When using a gateway cluster, the gateway ID refers to the primary (first) gateway in the cluster. In such cases, gateway ID is similar to gateway cluster ID." (`paths["/v1.0/myorg/gateways/{gatewayId}"]["get"].parameters[0].description`)
`Gateway.id`: "The gateway ID. When using a gateway cluster, the gateway ID refers to the primary (first) gateway in the cluster and is similar to the gateway cluster ID." (`definitions["Gateway"].properties.id.description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/gateways/get-gateway

URI: GET https://api.powerbi.com/v1.0/myorg/gateways/{gatewayId}
gatewayId (path, required, string/uuid), described in the spec record above.
Responses: 200 OK returns a Gateway object.
Gateway object properties: `id` (uuid; for a cluster, the primary member's ID); `name` and `type` give the gateway's name and type; `gatewayAnnotation` holds metadata about the gateway as JSON; `publicKey` is a `GatewayPublicKey` object; `gatewayStatus` reports the connectivity state of the gateway.
GatewayPublicKey object properties: exponent (the public key exponent), modulus (the public key modulus).
Sample response includes fields id, name, type, publicKey (with exponent and modulus).
