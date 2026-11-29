---
plane: Fabric
spotultra_id: "640"
operation_id: Items_GetUserDataFunction
capability: user-data-functions/user-data-function/get
method: GET
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 640 — Items_GetUserDataFunction

## Use this when

- Someone already knows the ID of a User Data Function and wants to see its current display name and description.
- Someone wants to check the folder a specific User Data Function currently lives in.
- Someone needs to confirm whether a known User Data Function carries a sensitivity label.
- Someone wants to see the tags currently applied to one specific, already-identified User Data Function.
- Someone wants to check a known User Data Function's default identity before invoking it.
- Someone needs to confirm that a specific User Data Function still exists in a workspace before acting on it further.
