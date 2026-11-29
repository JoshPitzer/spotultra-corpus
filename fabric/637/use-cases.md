---
plane: Fabric
spotultra_id: "637"
operation_id: Items_ListUserDataFunctions
capability: user-data-functions/user-data-function/list
method: GET
path: /v1/workspaces/{workspaceId}/userDataFunctions
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 637 — Items_ListUserDataFunctions

## 1. Checking what already exists before adding a new function

A developer is about to create a new User Data Function in a workspace and wants to confirm no item with the same display name already exists there. Listing the workspace's User Data Functions first shows the current set of names, avoiding a naming conflict or a duplicate item.

## 2. Finding the ID of a function to look up or manage

Someone knows the display name of a User Data Function but needs its item ID in order to retrieve its details, update it, or delete it. Listing the workspace's User Data Functions surfaces the ID that matches the known display name.

## 3. Building an inventory of a workspace's User Data Functions

A workspace administrator wants a complete picture of every User Data Function item in a workspace, including which ones carry a sensitivity label, for a governance review. Listing the items, paging through with the continuation token if the workspace has many, produces that inventory.
