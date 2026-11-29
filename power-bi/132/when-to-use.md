---
plane: PowerBI
spotultra_id: "132"
operation_id: Groups_GetGroups
capability: workspaces-folders/workspaces/list
method: GET
path: /v1.0/myorg/groups
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 132 — Groups_GetGroups

## Use this when

- You want to see every Power BI workspace you personally have access to.
- You need a workspace's id but only know its name, and want to look it up from your own accessible workspaces.
- You want to filter your workspaces by name or another property using an OData filter expression.
- You want to page manually through your accessible workspaces using a skip/top style of paging.
- You need to know which of your workspaces are on a dedicated capacity, and what capacity or storage format they use.
- You're integrating against the Power BI REST API (`api.powerbi.com`) and need the caller's workspace list in that API's own "group" format.
- A service principal profile needs to enumerate the workspaces it has been granted access to.
