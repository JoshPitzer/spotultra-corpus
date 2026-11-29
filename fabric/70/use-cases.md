---
plane: Fabric
spotultra_id: "70"
operation_id: Gateways_DeleteGateway
capability: gateways/gateways/delete
method: DELETE
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 70 — Gateways_DeleteGateway

## 1. Decommissioning a retired gateway machine

An IT admin has taken an on-premises data gateway machine out of service after migrating its data sources to a newer gateway cluster. The old gateway registration still shows up in the tenant's gateway list, causing confusion for report owners. The admin uses this operation to permanently delete the retired gateway by its ID so it no longer appears as a usable connection target.

## 2. Cleaning up a mistakenly created gateway

A gateway administrator accidentally created a duplicate gateway registration while testing a new environment. Since it was never wired up to any real data sources, they simply need it gone. This operation removes the erroneous gateway entry outright, keeping the tenant's gateway inventory accurate.

## 3. Offboarding an unused gateway during a governance cleanup

A platform team doing a periodic audit finds several gateways with no active connections or refresh schedules pointing at them. As part of tidying up unused infrastructure, they delete each unused gateway one at a time by ID using this operation, reducing the attack surface and administrative overhead of managing gateways nobody uses anymore.
