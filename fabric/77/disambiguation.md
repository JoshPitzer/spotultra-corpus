---
plane: Fabric
spotultra_id: "77"
operation_id: Gateways_CheckGatewayMemberStatus
capability: gateways/gateway-members/check-status
method: POST
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}/checkStatus
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 77 — Gateways_CheckGatewayMemberStatus

## Commonly confused with

### Fabric 74 — Gateways_ListGatewayMembers

This sibling returns the full list of a gateway's members and their stored attributes (name, version, enabled flag, public key); it does not probe live connectivity.

Choose Fabric 74 when: the goal is to see who the members of a gateway are and their stored settings.
Choose this operation when: the goal is to actively check whether one specific member is online or offline right now.

### Fabric 75 — Gateways_DeleteGatewayMember

This sibling permanently removes a gateway member from the cluster; it does not report its connectivity state.

Choose Fabric 75 when: the goal is to remove the gateway member from the cluster entirely.
Choose this operation when: the goal is to find out the member's current live status, not to remove it.

### Fabric 76 — Gateways_UpdateGatewayMember

This sibling changes a gateway member's stored display name or enabled flag; it does not check its live connectivity.

Choose Fabric 76 when: the goal is to rename the member or change its enabled setting.
Choose this operation when: the goal is to check whether the member is currently reachable and healthy, not to change its settings.
