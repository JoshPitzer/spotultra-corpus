---
plane: Fabric
spotultra_id: "74"
operation_id: Gateways_ListGatewayMembers
capability: gateways/gateway-members/list
method: GET
path: /v1/gateways/{gatewayId}/members
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 74 — Gateways_ListGatewayMembers

## 1. Auditing a gateway cluster's membership

An IT administrator managing an on-premises gateway cluster wants to confirm exactly which machines are currently registered as members before making a change to the cluster. Listing the gateway's members returns the full roster along with each member's version and enabled status in one call.

## 2. Finding members that need a version upgrade

A team responsible for keeping gateway software current needs to know which members of a cluster are running an outdated version. Listing the gateway members surfaces each member's installed `version`, letting the team identify the ones that fall behind.

## 3. Verifying a new gateway machine joined its cluster

After installing gateway software on a new machine and configuring it to join an existing cluster, an administrator wants to confirm the machine registered successfully. Listing the gateway's members shows whether the new machine now appears, and whether it's enabled.
