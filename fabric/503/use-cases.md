---
plane: Fabric
spotultra_id: "503"
operation_id: Workspaces_SetOutboundCloudConnectionRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 503 — Workspaces_SetOutboundCloudConnectionRules

## 1. Approving a trusted external SQL endpoint

A workspace has outbound access protection enabled and a data pipeline needs to reach a specific external SQL server. An administrator submits an updated outbound connection rule adding the server's hostname pattern as an allowed endpoint for the SQL connection type.

## 2. Allowing cross-workspace Lakehouse access

An administrator wants a restricted workspace to be able to read from a Lakehouse in a specific partner workspace. They set an outbound connection rule for the LakeHouse connection type that adds the partner workspace's ID to the allowed-workspaces list.

## 3. Locking down all unlisted outbound connections

As part of tightening a workspace's egress posture, a security team sets the outbound connection rules' top-level default action to Deny, so any cloud connection type not explicitly given its own allow rule is blocked by default.
