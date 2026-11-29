---
plane: Fabric
spotultra_id: "642"
operation_id: Items_GetUserDataFunctionDefinition
capability: user-data-functions/user-data-function/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 642 — Items_GetUserDataFunctionDefinition

## 1. Reviewing a function's actual code before trusting it

A developer inherited a workspace and wants to see what a specific User Data Function's code actually does before relying on it in a pipeline. Retrieving the definition returns the function's real content as decodable base64 parts, rather than just its item metadata.

## 2. Exporting a function's code and platform files

Someone needs to back up or archive a User Data Function's source before making risky changes elsewhere. Retrieving the definition returns the `UserDataFunctionV1.json` code part and the `.platform` part so they can be saved externally.

## 3. Polling for a definition that took longer to retrieve

A caller requested a User Data Function's definition and received a `202 Accepted` response because retrieval was still in progress. Using the returned `Location` and `x-ms-operation-id`, together with the `Retry-After` interval, the caller checks back until the definition is ready.
