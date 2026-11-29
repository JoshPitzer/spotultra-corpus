---
plane: Fabric
spotultra_id: "644"
operation_id: Workspaces_ListWorkspaceAccessDetails
capability: user-access/access-details/workspace
method: GET
path: /v1/admin/workspaces/{workspaceId}/users
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 644 — Workspaces_ListWorkspaceAccessDetails

## 1. Reviewing membership of a workspace during a security audit

A tenant admin is running a periodic security audit and needs to see the full membership of a workspace that belongs to another team, including which principals are Admins versus Viewers. Listing the workspace's access details returns that complete membership list without requiring the admin to join the workspace.

## 2. Reassigning a workspace after its owner leaves

A workspace's sole Admin has left the organization, and a tenant admin needs to see who else has any role on it before deciding how to reassign ownership. Listing the workspace's access details surfaces every remaining principal and their current role.

## 3. Confirming whether a group has access to a workspace

A tenant admin is following up on a question about whether a particular security group has any role in a workspace owned by another department. Listing the workspace's access details shows whether that group appears in the membership list and what role it holds.
