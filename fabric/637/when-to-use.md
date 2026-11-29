---
plane: Fabric
spotultra_id: "637"
operation_id: Items_ListUserDataFunctions
capability: user-data-functions/user-data-function/list
method: GET
path: /v1/workspaces/{workspaceId}/userDataFunctions
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 637 — Items_ListUserDataFunctions

## Use this when

- Someone wants to see every User Data Function item that exists in a workspace.
- Someone needs to check whether a User Data Function with a particular name already exists in a workspace before doing something else with it.
- Someone wants to find the ID of a User Data Function so they can look it up, update it, or remove it later.
- Someone wants to list only the User Data Functions inside one specific folder of a workspace, rather than the whole workspace.
- Someone wants to audit which User Data Functions in a workspace carry a sensitivity label or a particular tag.
- Someone is building an inventory of a workspace's items and needs to page through a large number of User Data Functions.
