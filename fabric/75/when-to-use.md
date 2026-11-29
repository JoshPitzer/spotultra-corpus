---
plane: Fabric
spotultra_id: "75"
operation_id: Gateways_DeleteGatewayMember
capability: gateways/gateway-members/delete
method: DELETE
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 75 — Gateways_DeleteGatewayMember

## Use this when

- You're decommissioning a machine and need to remove it as a member of an on-premises gateway cluster.
- A gateway member machine has been permanently retired and should no longer be counted as part of the cluster.
- You need to clean up a stale or duplicate gateway member entry left behind after reinstalling gateway software.
- You're shrinking a gateway cluster and need to remove one or more secondary members.
- An administrator has confirmed a specific gateway member is no longer in use and wants it removed from the tenant's gateway inventory.
