---
plane: Fabric
spotultra_id: "640"
operation_id: Items_GetUserDataFunction
capability: user-data-functions/user-data-function/get
method: GET
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 640 — Items_GetUserDataFunction

## 1. Confirming a function's current display name and description

A developer has the ID of a User Data Function from a previous listing and wants to double-check its current display name and description before referencing it in documentation. Getting the item by ID returns those properties directly.

## 2. Checking a function's sensitivity label before sharing access

Someone is about to grant a colleague access to a User Data Function and wants to confirm whether it carries a sensitivity label first. Retrieving the item's properties surfaces the `sensitivityLabel` field so that decision can be made with current information.

## 3. Verifying a function still exists before automating against it

An automation script has a stored User Data Function ID and needs to confirm the item still exists and is reachable before invoking further steps against it. Calling get on the known ID either returns its current properties or surfaces an `ItemNotFound` error.
