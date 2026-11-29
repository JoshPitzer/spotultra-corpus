---
plane: Fabric
spotultra_id: "75"
operation_id: Gateways_DeleteGatewayMember
capability: gateways/gateway-members/delete
method: DELETE
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 75 — Gateways_DeleteGatewayMember

## Commonly confused with

### Fabric 74 — Gateways_ListGatewayMembers

This sibling returns the full list of a gateway's members and their details; it changes nothing.

Choose Fabric 74 when: the goal is to see which members currently belong to a gateway cluster, without removing any of them.
Choose this operation when: the goal is to permanently remove one specific, already-identified gateway member from the cluster.

### Fabric 76 — Gateways_UpdateGatewayMember

This sibling changes a gateway member's display name or enabled state, but keeps the member as part of the cluster.

Choose Fabric 76 when: the goal is to rename a gateway member or turn it on/off, while it stays in the cluster.
Choose this operation when: the goal is to remove the member from the cluster entirely, not merely disable or rename it.

### Fabric 77 — Gateways_CheckGatewayMemberStatus

This sibling checks a gateway member's live connectivity and health without changing its membership.

Choose Fabric 77 when: the goal is to find out whether a gateway member is currently online or offline.
Choose this operation when: the goal is to permanently remove the gateway member, regardless of its current online/offline status.
