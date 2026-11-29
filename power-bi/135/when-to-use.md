---
plane: PowerBI
spotultra_id: "135"
operation_id: Groups_GetGroup
capability: workspaces-folders/workspaces/get
method: GET
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 135 — Groups_GetGroup

## Use this when

- You know a Power BI workspace's ID and want to confirm its current name.
- You need to check whether a specific workspace is read-only.
- You want to know whether a workspace is assigned to a dedicated capacity, and if so, which one.
- You need a workspace's default dataset storage format (Small or Large).
- You want the dataflow storage account ID associated with a workspace.
- You need to find the Log Analytics workspace assigned to a specific Power BI workspace.
