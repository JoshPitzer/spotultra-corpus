---
plane: PowerBI
spotultra_id: "28"
operation_id: Groups_GetGroupsAsAdmin
capability: tenant-inventory-audit/admin-groups/list
method: GET
path: /v1.0/myorg/admin/groups
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 28 — Groups_GetGroupsAsAdmin

## 1. Tenant-wide workspace inventory

A tenant administrator wants a current census of every workspace that exists across the organization, including who has capacity assigned and which workspaces are read-only. Calling this operation as an admin returns workspace records for the whole tenant in one paged query, rather than only the workspaces the caller personally belongs to.

## 2. Finding deleted workspaces to review

An administrator suspects some workspaces have been deleted and wants to see them before deciding whether any should be restored. Using this operation's `$filter` parameter with a condition on workspace state surfaces exactly the deleted workspaces across the tenant.

## 3. Pulling workspace contents in bulk for a governance report

An administrator is compiling a report that needs, for every workspace, the reports, dashboards, and datasets it contains. Using this operation's `$expand` parameter inlines that related content directly in the response, avoiding a separate call per workspace per artifact type.
