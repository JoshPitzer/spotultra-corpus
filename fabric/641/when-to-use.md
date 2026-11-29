---
plane: Fabric
spotultra_id: "641"
operation_id: Items_UpdateUserDataFunction
capability: user-data-functions/user-data-function/update
method: PATCH
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 641 — Items_UpdateUserDataFunction

## Use this when

- Someone wants to rename a known User Data Function to a clearer or more accurate display name.
- Someone wants to update the description of an existing User Data Function to reflect what it actually does now.
- Someone is cleaning up naming conventions across a workspace and needs to correct the display name of one specific User Data Function.
- Someone wants to add or refresh a User Data Function's description for documentation purposes, without touching its code.
- Someone needs to fix a typo or outdated wording in a User Data Function's display name or description after reviewing it.
