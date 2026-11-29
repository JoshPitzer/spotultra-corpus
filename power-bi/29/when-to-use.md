---
plane: PowerBI
spotultra_id: "29"
operation_id: Groups_GetGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/get
method: GET
path: /v1.0/myorg/admin/groups/{groupId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 29 — Groups_GetGroupAsAdmin

## Use this when

- As a tenant administrator, you already know a workspace's ID and need its current properties — capacity assignment, storage format, read-only status, state — without pulling the entire tenant's workspace list.
- You want to confirm whether a specific workspace assigned to a dedicated capacity, or check its default dataset storage format, before making a change to it.
- You need to check whether a specific workspace has a Log Analytics workspace assigned to it.
- You want that one workspace's reports, dashboards, datasets, dataflows, or workbooks returned inline in the same call, rather than issuing separate calls per artifact type.
- You are following up on a workspace surfaced by a broader tenant scan and now need its full, current detail as an administrator, without needing to belong to that workspace yourself.
