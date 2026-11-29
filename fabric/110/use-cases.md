---
plane: Fabric
spotultra_id: "110"
operation_id: Workspaces_ListNetworkingCommunicationPolicies
capability: fabric-networking/communication-policies/list
method: GET
path: /v1/admin/workspaces/networking/communicationpolicies
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 110 — Workspaces_ListNetworkingCommunicationPolicies

## 1. Running a tenant-wide network security audit

A Fabric administrator needs to confirm which workspaces across the organization have network access protection turned on before a security review. Listing the communication policies surfaces every protected workspace and its inbound and outbound rules in one pass.

## 2. Verifying outbound connection restrictions after a policy rollout

After rolling out stricter outbound access rules to several workspaces, an administrator wants to confirm the change took effect as expected. Listing the communication policies shows the current default action and allowed endpoints or workspaces for each connection type, tenant-wide.

## 3. Investigating which workspaces restrict gateway access

A administrator is troubleshooting a report that gateway connections are being blocked and wants to identify which workspaces have gateway access restrictions configured. Listing the communication policies reveals each protected workspace's allowed gateways and default action.
