---
plane: Fabric
spotultra_id: "74"
operation_id: Gateways_ListGatewayMembers
capability: gateways/gateway-members/list
method: GET
path: /v1/gateways/{gatewayId}/members
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 74 — Gateways_ListGatewayMembers

## Use this when

- You need to see every machine registered as a member of an on-premises gateway cluster.
- You want to confirm which gateway members are currently enabled versus disabled before routing traffic to them.
- You're checking the installed gateway version on each member of a cluster, for example to spot members that need upgrading.
- You need a member's public key to prepare credentials for a connection that will route through that gateway.
- You're building an inventory or health dashboard of an organization's on-premises gateway clusters and their members.
- You want to confirm a newly installed gateway machine has successfully joined the expected cluster.
