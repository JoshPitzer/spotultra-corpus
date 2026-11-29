---
plane: PowerBI
spotultra_id: "121"
operation_id: Gateways_GetGateways
capability: gateways/gateways/list
method: GET
path: /v1.0/myorg/gateways
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 121 — Gateways_GetGateways

## Use this when

- You want to see every on-premises data gateway you personally administer in Power BI, without knowing any gateway's ID ahead of time.
- You're setting up a new dataset connection and need to check which gateways are available to route through before picking one.
- You're auditing your gateway footprint and want a quick inventory of names, types, and connectivity statuses in one call.
- You need each gateway's public key (exponent and modulus) to encrypt credentials before configuring a data source on that gateway.
- You want to confirm a gateway is online and reachable by checking its connectivity status across your full list of administered gateways.
- You're building a picker or dropdown in a tool that lets an admin choose which of their gateways to attach to a dataset or data source.
- You need the ID of a gateway or gateway cluster you manage so you can use it in a follow-up call against a specific gateway.
