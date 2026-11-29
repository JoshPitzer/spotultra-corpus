---
plane: PowerBI
spotultra_id: "121"
operation_id: Gateways_GetGateways
capability: gateways/gateways/list
method: GET
path: /v1.0/myorg/gateways
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 121 — Gateways_GetGateways

## Spec source

`tools/sources/authoring/gateways/actions/gateways.json` — the operation located by `"x-spotultra-spotultra-id": "121"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/gateways/actions/gateways.json` (spec record)

Returns a list of gateways for which the user is an admin. (`paths["/v1.0/myorg/gateways"]["get"].summary`)
Permissions: The user must have gateway admin permissions. (`paths["/v1.0/myorg/gateways"]["get"].description`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All (`paths["/v1.0/myorg/gateways"]["get"].description`)
Limitations: Virtual network (VNet) gateways aren't supported. (`paths["/v1.0/myorg/gateways"]["get"].description`)
Gateways (object): "The OData response wrapper for a list of Power BI gateways" (`definitions["Gateways"].description`) — properties `@odata.context` (string) and `value` (Gateway[], "The list of gateways" (`definitions["Gateways"].properties.value.description`)).
GatewayPublicKey (object): "A Power BI gateway public key" (`definitions["GatewayPublicKey"].description`) — properties `exponent` (string, "The public key exponent" (`definitions["GatewayPublicKey"].properties.exponent.description`)), `modulus` (string, "The public key modulus" (`definitions["GatewayPublicKey"].properties.modulus.description`)).
Gateway: "A Power BI gateway" (`definitions["Gateway"].description`)
Gateway `id`: "The gateway ID. When using a gateway cluster, the gateway ID refers to the primary (first) gateway in the cluster and is similar to the gateway cluster ID." (`definitions["Gateway"].properties.id.description`)
Gateway `type`: "The gateway type" (`definitions["Gateway"].properties.type.description`)
Gateway `gatewayAnnotation`: "Gateway metadata in JSON format" (`definitions["Gateway"].properties.gatewayAnnotation.description`)
Gateway `gatewayStatus`: "The gateway connectivity status" (`definitions["Gateway"].properties.gatewayStatus.description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/gateways/get-gateways

Request: GET https://api.powerbi.com/v1.0/myorg/gateways
Responses: 200 OK returns a Gateways object.
Gateway (object) property types: `id` (string uuid), `name` (string, holding the gateway's name), `type` (string), `gatewayAnnotation` (string), `publicKey` (`GatewayPublicKey`, which carries the gateway's public key), `gatewayStatus` (string).
Sample response is a 200 object whose `value` array holds gateway objects carrying `id` (uuid string), `name`, `type` and `publicKey` (with `exponent` and `modulus`).
