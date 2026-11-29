---
plane: Fabric
spotultra_id: "641"
operation_id: Items_UpdateUserDataFunction
capability: user-data-functions/user-data-function/update
method: PATCH
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 641 — Items_UpdateUserDataFunction

## Operation

PATCH `/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the item-level properties of one specific, already-identified User Data Function. A User Data Function is a Fabric item type that hosts a collection of user-authored functions; this call edits that item's own display name and/or description — it does not touch the function code or definitions inside the item, and it does not create or remove items.

The caller supplies the workspace ID and the User Data Function's own ID, together with a request body naming which properties to change. Only the properties included in the request body are affected; anything left out is left as it was.

## What it returns or changes

The request body can set `displayName` (must follow the naming rules for the item type) and `description` (maximum 256 characters). The response is the updated `UserDataFunction` object, reflecting the new values, and can carry `id`, `displayName`, `description`, item `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`. The call changes the named item's display name and/or description in the workspace; it does not change the item's code, folder location, tags, or sensitivity label.

## Who can call it and at what scope

The change is scoped to the single named item, not tenant-wide: the operation updates only the one User Data Function identified by `userDataFunctionId` inside the one workspace identified by `workspaceId`. The caller must have *read and write* permissions for that UserDataFunction, and must hold the `Item.ReadWrite.All` delegated scope. Only the user identity is supported; service principals and managed identities are not supported for this operation.

## Limitations

A `429 Too Many Requests` response returns a `Retry-After` header indicating how long to wait before retrying. Common error codes: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request. No pagination, preview/beta flags, or plan restrictions are stated.
