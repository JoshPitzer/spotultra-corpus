---
plane: Fabric
spotultra_id: "105"
operation_id: Workspaces_ListWorkspaces
capability: tenant-inventory-audit/admin-workspaces/list
method: GET
path: /v1/admin/workspaces
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 105 — Workspaces_ListWorkspaces

## 1. Building a complete tenant-wide workspace inventory

A Fabric administrator needs a full census of every workspace across the organization for a governance or licensing review, including workspaces no single person belongs to. Calling this operation without filters, and paging through with the continuation token, returns that complete tenant-wide list.

## 2. Finding deleted workspaces before restoring one

An administrator needs to locate a workspace that was deleted, as a first step toward restoring it. Filtering the tenant-wide list by `state=deleted` surfaces every deleted workspace in the tenant, regardless of who owned it.

## 3. Auditing capacity assignment and encryption coverage

An administrator managing a Fabric capacity wants to confirm which workspaces are assigned to it and whether customer-managed-key encryption is active on each. Filtering by `capacityId` and requesting `include=encryption` returns that capacity's workspaces along with their encryption status.
