---
plane: Fabric
spotultra_id: "72"
operation_id: Gateways_UpdateGateway
capability: gateways/gateways/update
method: PATCH
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 72 — Gateways_UpdateGateway

## 1. Renaming a gateway after a reorganization

A team renames its department and wants the on-premises gateway cluster it manages to reflect the new name instead of the old one. An administrator with admin permission on that gateway sends an update with the new display name so anyone browsing the gateway list immediately recognizes it, without having to remove and recreate the gateway.

## 2. Locking down which connectors an on-premises gateway can serve

A security team decides that a particular on-premises gateway should no longer allow custom connectors to be used through it, to reduce the attack surface for data source connections. The gateway administrator updates the gateway to disable custom connector support, changing its ongoing behavior without disrupting the gateway cluster itself.

## 3. Resizing a virtual network gateway's member pool

A data platform team notices their virtual network gateway is running close to its current member gateway ceiling during peak refresh windows. An admin updates the gateway's minimum and maximum member gateway counts so it can scale to more members automatically, rather than deleting and re-provisioning the gateway from scratch.
