---
plane: PowerBI
spotultra_id: "28"
operation_id: Groups_GetGroupsAsAdmin
capability: tenant-inventory-audit/admin-groups/list
method: GET
path: /v1.0/myorg/admin/groups
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 28 — Groups_GetGroupsAsAdmin

## Use this when

- As a tenant administrator, you need a full inventory of every workspace across the organization, not just the ones you personally belong to.
- You want to find all deleted workspaces in the tenant, for example by filtering on workspace state, so they can be reviewed or restored.
- You need to page through the tenant's entire workspace population in batches because there are more workspaces than fit in a single request.
- You want each returned workspace to already include its users, reports, dashboards, datasets, dataflows, or workbooks inline, rather than making a separate lookup per workspace.
- You are building a tenant-wide governance or audit report and need workspace-level metadata (capacity assignment, read-only status, workspace type, state) for every workspace in the organization at once.
- You need to search or filter the tenant's workspaces by name or other property using an OData filter condition, across the whole organization rather than a single workspace.
