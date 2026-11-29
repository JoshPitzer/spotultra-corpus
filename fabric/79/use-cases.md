---
plane: Fabric
spotultra_id: "79"
operation_id: Gateways_ListGatewayRoleAssignments
capability: user-access/gateway-role-assignments/list
method: GET
path: /v1/gateways/{gatewayId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 79 — Gateways_ListGatewayRoleAssignments

## 1. Auditing who administers a shared gateway

An IT administrator responsible for an on-premises data gateway wants to confirm exactly who can administer it or create connections through it before a security review. Listing the gateway's role assignments shows every user, group, and service principal currently holding Admin, ConnectionCreatorWithResharing, or ConnectionCreator rights.

## 2. Finding an assignment ID before making a change

An administrator needs to change or remove a specific person's access to a gateway but only knows the person's name, not the internal role assignment ID. Listing the gateway's role assignments surfaces the matching principal and its assignment ID, needed to target the update or removal correctly.

## 3. Confirming a new grant took effect

After asking someone else to add a colleague to a gateway, a user wants to verify the grant actually happened. Listing the role assignments on the gateway confirms whether the colleague now appears with the expected role.
