---
plane: Fabric
spotultra_id: "502"
operation_id: Workspaces_GetOutboundCloudConnectionRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 502 — Workspaces_GetOutboundCloudConnectionRules

## 1. Verifying an approved external endpoint

An analyst needs to confirm that a specific external hostname is already permitted for outbound SQL connections from a workspace with outbound access protection enabled. This operation returns the connection rules so they can check the endpoint pattern against the list.

## 2. Diagnosing a failed cross-workspace Lakehouse connection

A data engineer's pipeline fails to reach a Lakehouse in another workspace. They call this operation to see whether that target workspace is on the allowed-workspaces list for the LakeHouse connection type.

## 3. Reviewing outbound cloud connection rules before an update

Before adding or removing an allowed endpoint or workspace for a connection type, an administrator reads the current outbound cloud connection rules and their ETag with this operation, since the write operation replaces the full rule set.
