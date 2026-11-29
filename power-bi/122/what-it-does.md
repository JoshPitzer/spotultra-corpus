---
plane: PowerBI
spotultra_id: "122"
operation_id: Gateways_GetGateway
capability: gateways/gateways/get
method: GET
path: /v1.0/myorg/gateways/{gatewayId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 122 — Gateways_GetGateway

## Operation

GET `/v1.0/myorg/gateways/{gatewayId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the details of one specific data gateway, identified by its gateway ID. A gateway is the on-premises or virtual-network bridge that lets Power BI reach data sources that aren't directly accessible over the internet, and this call looks up a single named gateway rather than browsing the whole fleet.

When the gateway being requested is part of a gateway cluster, the ID supplied is the ID of the primary (first) gateway in that cluster — it behaves as the identifier for the cluster as a whole, so retrieving that ID returns the cluster's representative gateway record.

The call takes no request body; the only input is the gateway ID in the URL path. It performs a read only — nothing about the gateway is modified by calling it.

## What it returns or changes

On success (200 OK) it returns a single Gateway object with these fields worth knowing: `id` (the gateway's uuid, or the cluster ID when the gateway is a cluster's primary member), `name` (the gateway's display name), `type` (the gateway type), `gatewayAnnotation` (gateway metadata encoded as a JSON string, which can include configuration details), `gatewayStatus` (the gateway's current connectivity status), and `publicKey` (an object with `exponent` and `modulus`, the gateway's public key used for credential encryption).

There are no optional query parameters that change the shape of the response — the only input is the gateway ID itself.

## Who can call it and at what scope

Results are scoped to the single gateway identified in the path, not tenant-wide — the caller must have gateway admin permissions on that specific gateway to retrieve it, not blanket admin rights over every gateway in the tenant. The call requires the delegated scope Dataset.ReadWrite.All or Dataset.Read.All. It is documented for standard (non-admin-API) callers using delegated permissions, consistent with user or service-principal identities holding those scopes and the gateway-admin role on the target gateway.

## Limitations

Virtual network (VNet) gateways aren't supported.
