---
plane: PowerBI
spotultra_id: "134"
operation_id: Groups_DeleteGroup
capability: workspaces-folders/workspaces/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 134 — Groups_DeleteGroup

## Use this when

- You want to permanently remove a Power BI workspace (group) that is no longer needed.
- A project or team workspace has served its purpose and you want it removed rather than left sitting in the tenant.
- You need to tear down a workspace that was created for testing or embedding purposes once it's no longer needed.
- You're building a Power BI Embedded multi-tenancy solution and need a service principal profile to clean up a tenant's workspace programmatically.
- You're decommissioning a workspace as part of retiring a solution built on Power BI.
- You want to remove a workspace entirely, rather than just changing its contents or who has access to it.
