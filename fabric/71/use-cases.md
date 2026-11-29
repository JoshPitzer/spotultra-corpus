---
plane: Fabric
spotultra_id: "71"
operation_id: Gateways_GetGateway
capability: gateways/gateways/get
method: GET
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 71 — Gateways_GetGateway

## 1. Confirming a gateway before building a connection

A developer is about to configure a new data connection and knows the ID of the on-premises gateway it should route through, but not its current details. They call this operation to retrieve the gateway's public key, so the connection's credentials can be encrypted correctly, and to confirm the gateway's version and cluster size before proceeding.

## 2. Checking connector and refresh permissions on a specific gateway

An administrator has been told that scheduled refreshes for a cloud connection are failing and suspects the on-premises gateway involved may not allow cloud connection refresh. They look up the gateway by its ID to see the current values of its allowCloudConnectionRefresh and allowCustomConnectors settings, without needing to browse the full list of gateways in the tenant.

## 3. Verifying a virtual network gateway's capacity and sizing before use

A team is about to route traffic through a virtual network gateway and wants to confirm it is still tied to the expected Fabric capacity and has an appropriate member gateway count range. They retrieve the gateway by ID to check its capacityId, minMemberGatewayCount, and maxMemberGatewayCount before relying on it.
