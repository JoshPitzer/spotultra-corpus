---
plane: Fabric
spotultra_id: "68"
operation_id: Gateways_ListGateways
capability: gateways/gateways/list
method: GET
path: /v1/gateways
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 68 — Gateways_ListGateways

## 1. Finding a gateway's ID before acting on it

A data engineer wants to restart a gateway that's been dropping connections, but they only know its display name, not its object ID. Listing the gateways they have permission for lets them scan the results, match the display name, and pull out the ID they need for the restart call. This is the right starting point whenever the next step requires a gateway ID that isn't already known.

## 2. Building a self-service gateway picker

A team is building an internal tool that lets analysts choose which gateway to route a new connection through. Before showing the picker, the tool calls this operation to fetch every gateway the signed-in user has permission for, across on-premises and virtual network types, and populates the dropdown from the results. This operation is the natural fit because it returns the full mixed set in one call rather than requiring separate queries per gateway type.

## 3. Auditing gateway access before a permissions review

An administrator preparing for an access review wants to see exactly which gateways a particular service principal currently has permission to use. Running this operation under that service principal's identity returns the gateways it can see, giving the administrator a concrete list to compare against what access should exist, and to page through with the continuation token if the account has many gateways.
