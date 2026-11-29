---
plane: Fabric
spotultra_id: "76"
operation_id: Gateways_UpdateGatewayMember
capability: gateways/gateway-members/update
method: PATCH
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 76 — Gateways_UpdateGatewayMember

## Commonly confused with

### Fabric 74 — Gateways_ListGatewayMembers

This sibling returns the full list of a gateway's members and their current details; it changes nothing.

Choose Fabric 74 when: the goal is to see the current members and their settings before deciding whether to change one.
Choose this operation when: the goal is to actually change a specific member's display name or enabled state.

### Fabric 75 — Gateways_DeleteGatewayMember

This sibling permanently removes a member from the gateway cluster rather than modifying its attributes.

Choose Fabric 75 when: the goal is to remove the gateway member from the cluster entirely.
Choose this operation when: the goal is to keep the member in the cluster but change its display name or enabled state.

### Fabric 77 — Gateways_CheckGatewayMemberStatus

This sibling checks a gateway member's live connectivity and health; it does not change any stored attribute.

Choose Fabric 77 when: the goal is to find out whether a gateway member is currently online or offline.
Choose this operation when: the goal is to change the member's stored display name or enabled flag, not to check its live status.
