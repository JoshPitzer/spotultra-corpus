---
plane: Fabric
spotultra_id: "75"
operation_id: Gateways_DeleteGatewayMember
capability: gateways/gateway-members/delete
method: DELETE
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 75 — Gateways_DeleteGatewayMember

## 1. Decommissioning a retired gateway machine

An IT team is retiring an on-premises server that was running as a member of a gateway cluster. Once the machine is powered down for good, they delete its gateway member entry so the cluster no longer counts it among its active members.

## 2. Removing a duplicate or stale member entry

After reinstalling gateway software on a machine, an administrator notices a leftover, no-longer-functional member entry for that machine in the cluster. Deleting the stale gateway member entry cleans up the cluster's membership list.

## 3. Shrinking an oversized gateway cluster

A gateway cluster was scaled up for a temporary workload and now has more secondary members than needed going forward. An administrator removes the extra secondary gateway members one at a time to bring the cluster back down to its intended size.
