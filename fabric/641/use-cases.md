---
plane: Fabric
spotultra_id: "641"
operation_id: Items_UpdateUserDataFunction
capability: user-data-functions/user-data-function/update
method: PATCH
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 641 — Items_UpdateUserDataFunction

## 1. Renaming a function after a naming-convention cleanup

A workspace owner is standardizing item names across a workspace and needs to rename a User Data Function from a placeholder name to one that matches the new convention. Updating the item's `displayName` applies the new name without touching the function's code.

## 2. Refreshing a stale description

A team's User Data Function description no longer matches what the function actually does after months of changes to the code. Updating the item's `description` brings the documentation in line with current reality.

## 3. Fixing a typo spotted during a review

Someone reviewing a workspace's items notices a typo in a User Data Function's display name. Updating just the `displayName` field corrects it without disturbing the description, code, tags, or any other property of the item.
