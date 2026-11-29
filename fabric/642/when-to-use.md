---
plane: Fabric
spotultra_id: "642"
operation_id: Items_GetUserDataFunctionDefinition
capability: user-data-functions/user-data-function/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 642 — Items_GetUserDataFunctionDefinition

## Use this when

- Someone wants to see the actual code inside a known User Data Function, not just its name or description.
- Someone needs to export a User Data Function's code and platform files, for example to inspect or back them up.
- Someone wants to review what a specific User Data Function actually does before relying on it, by reading its real definition content.
- Someone needs the raw base64-encoded content of a User Data Function's parts so it can be decoded and examined.
- Someone is retrieving a User Data Function's definition and needs to request it in a particular format.
- Someone has kicked off retrieving a User Data Function's definition and now needs to poll for the result of that long-running operation.
