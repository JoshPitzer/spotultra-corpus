---
plane: Fabric
spotultra_id: "640"
operation_id: Items_GetUserDataFunction
capability: user-data-functions/user-data-function/get
method: GET
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 640 — Items_GetUserDataFunction

## Operation

GET `/v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the item-level properties of one specific User Data Function that the caller already knows the ID of. A User Data Function is a Fabric item type that hosts a collection of user-authored functions; this call reads that item's own metadata — not the code or function definitions inside it, and not a list of other items in the workspace.

The caller supplies the workspace ID and the User Data Function's own ID, and the operation returns that single item's current properties as they exist in Fabric right now.

## What it returns or changes

The response is a `UserDataFunction` object. It can carry the item's `id`, `displayName`, `description`, item `type`, `workspaceId`, `folderId`, any applied `tags`, the item's `defaultIdentity`, and its `sensitivityLabel`. Nothing in the tenant or workspace is changed by this call; it takes no optional parameters beyond the two required path identifiers, so there is no parameter that alters what is returned.

## Who can call it and at what scope

Results are scoped to the single named item, not tenant-wide: the operation returns the properties of the one User Data Function identified by `userDataFunctionId` inside the one workspace identified by `workspaceId`. The caller must have *read* permissions for that UserDataFunction, and must hold the `Item.Read.All` or `Item.ReadWrite.All` delegated scope. Only the user identity is supported; service principals and managed identities are not supported for this operation.

## Limitations

A `429 Too Many Requests` response returns a `Retry-After` header indicating how long to wait before retrying. Common error code: `ItemNotFound` — the requested item was not found. No pagination, preview/beta flags, or plan restrictions are stated.
