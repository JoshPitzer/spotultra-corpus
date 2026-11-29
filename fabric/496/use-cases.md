---
plane: Fabric
spotultra_id: "496"
operation_id: Workspaces_GetNetworkCommunicationPolicy
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 496 — Workspaces_GetNetworkCommunicationPolicy

## 1. Confirming a workspace's network posture before an audit

A security reviewer needs to document whether a given workspace blocks inbound public access and whether it restricts outbound public access. Calling this operation returns both default actions in one response, giving the reviewer the workspace's baseline network posture without inspecting every rule set individually.

## 2. Diagnosing a sudden connector failure

A workspace administrator notices that an outbound connector, such as a data gateway or SQL connection, has stopped working. Checking the workspace's overall network communication policy quickly shows whether outbound access was recently switched to Deny, which would explain why more specific gateway or connection rules are now being enforced.

## 3. Reading the current policy before updating it

Before changing a workspace's inbound or outbound default action, an administrator first reads the existing policy and its ETag with this operation, since the update operation overwrites the whole policy and expects the full object, plus optionally the ETag, in the request.
