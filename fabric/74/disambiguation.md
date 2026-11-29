---
plane: Fabric
spotultra_id: "74"
operation_id: Gateways_ListGatewayMembers
capability: gateways/gateway-members/list
method: GET
path: /v1/gateways/{gatewayId}/members
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 74 — Gateways_ListGatewayMembers

## Commonly confused with

### Fabric 75 — Gateways_DeleteGatewayMember

This sibling removes one specific gateway member from the cluster by its member ID, rather than returning information about the members.

Choose Fabric 75 when: the goal is to permanently remove a specific gateway member from the cluster.
Choose this operation when: the goal is to see the full list of a gateway's members and their current details, not to change anything.

### Fabric 76 — Gateways_UpdateGatewayMember

This sibling changes a specific gateway member's display name or enabled state by its member ID, rather than returning the current membership list.

Choose Fabric 76 when: the goal is to rename a gateway member or enable/disable it.
Choose this operation when: the goal is to read the current list of members and their settings, not to change any of them.

### Fabric 77 — Gateways_CheckGatewayMemberStatus

This sibling checks the live connectivity and health status of one specific gateway member, rather than listing the members and their stored attributes.

Choose Fabric 77 when: the goal is to find out whether a specific gateway member is currently online or offline right now.
Choose this operation when: the goal is to enumerate the members of a gateway and their stored details (name, version, enabled flag, public key), not their live connectivity state.
