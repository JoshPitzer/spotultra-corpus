---
plane: Fabric
spotultra_id: "634"
operation_id: Workspaces_UnapplyWorkspaceTags
capability: tags/workspace-tags/unapply
method: POST
path: /v1/workspaces/{workspaceId}/unapplyTags
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 634 — Workspaces_UnapplyWorkspaceTags

## 1. Removing an outdated department tag from a workspace

A Fabric administrator notices a workspace still carries a "Human resources" tag after ownership moved to a different department, and needs that tag removed from the workspace itself. Calling this operation with the workspace's ID and the tag's ID detaches it.

## 2. Cleaning up project tags after a workspace's project concludes

A workspace tagged "Engineering P1" for a completed project no longer needs that classification. A Fabric administrator or a service principal with tenant-wide rights removes the tag from the workspace so it no longer appears under that project filter.

## 3. Tenant-wide tag remediation through an admin tool

A governance tool authenticated as a service principal with `Tenant.ReadWrite.All` scope scans workspaces for tags that no longer meet policy and removes them from each affected workspace by calling this operation.
