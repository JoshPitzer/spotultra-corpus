---
plane: Fabric
spotultra_id: "70"
operation_id: Gateways_DeleteGateway
capability: gateways/gateways/delete
method: DELETE
path: /v1/gateways/{gatewayId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 70 — Gateways_DeleteGateway

## Use this when

- You have decommissioned an on-premises or VNet gateway machine and need to remove its registration from the tenant so it stops appearing as an available gateway.
- A gateway was created by mistake, duplicated, or is a leftover from testing and you want to permanently get rid of it.
- You are cleaning up unused or orphaned gateways that no longer have any active connections or refreshes pointing at them, and want to reduce clutter in the gateway list.
- You are retiring a gateway as part of migrating data sources to a different or newer gateway, and need to remove the old registration once the migration is complete.
- You need to permanently and irreversibly remove a specific gateway by its ID, as a deliberate administrative cleanup action.
- Your organization is offboarding a gateway administrator or machine and the associated gateway entry must be deleted rather than merely disabled.
