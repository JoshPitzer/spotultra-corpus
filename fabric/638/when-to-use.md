---
plane: Fabric
spotultra_id: "638"
operation_id: Items_CreateUserDataFunction
capability: user-data-functions/user-data-function/create
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 638 — Items_CreateUserDataFunction

## Use this when

- Someone wants to add a brand-new User Data Function item to a workspace.
- Someone wants to create a User Data Function and publish its code/definition in the same step, rather than creating an empty item first.
- Someone wants to create a User Data Function with a description so its purpose is documented from the start.
- Someone wants to create a User Data Function with a sensitivity label already applied to it.
- Someone is provisioning a new workspace's items and needs to add its User Data Functions programmatically.
