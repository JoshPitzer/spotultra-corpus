---
plane: PowerBI
spotultra_id: "122"
operation_id: Gateways_GetGateway
capability: gateways/gateways/get
method: GET
path: /v1.0/myorg/gateways/{gatewayId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 122 — Gateways_GetGateway

## Use this when

- You already know the ID of a specific gateway and want to confirm it still exists and is reachable.
- You need to check whether a particular gateway is currently connected, based on its connectivity status.
- You want to look up the display name or type of a gateway you only have the ID for.
- You need the gateway's public key (exponent and modulus) to encrypt credentials before binding a data source to that gateway.
- You're troubleshooting a data refresh failure and want to pull up the current state of the exact gateway a dataset depends on.
- You want to read a gateway's metadata annotation to inspect its configuration details.
- You're building a workflow that operates on one known gateway (or gateway cluster) and need its current details before acting further.
