---
plane: Fabric
spotultra_id: "76"
operation_id: Gateways_UpdateGatewayMember
capability: gateways/gateway-members/update
method: PATCH
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 76 — Gateways_UpdateGatewayMember

## 1. Renaming a gateway member for clarity

An administrator finds that a gateway member's default display name doesn't indicate which physical server it runs on. Updating the member's `displayName` to something descriptive makes the cluster's membership list easier to manage going forward.

## 2. Taking a gateway member offline for maintenance

Before performing scheduled maintenance on a server hosting a gateway member, an administrator wants to stop it from being used to route connections. Setting the member's `enabled` flag to false disables it without removing it from the cluster.

## 3. Re-enabling a gateway member after maintenance completes

Once maintenance on a gateway member's host machine is finished, the administrator wants traffic to resume flowing through it. Setting the member's `enabled` flag back to true restores it to active use in the cluster.
