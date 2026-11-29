---
plane: Fabric
spotultra_id: "111"
operation_id: Workspaces_DeleteWorkspace
capability: workspaces-folders/workspaces/delete
method: DELETE
path: /v1/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 111 — Workspaces_DeleteWorkspace

## Operation

DELETE `/v1/workspaces/{workspaceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes a Fabric workspace, identified by its workspace ID, along with all the items contained inside it. It is the Fabric-side counterpart to removing a workspace entirely rather than modifying its contents, membership, or settings — once issued, the workspace and everything it held are gone.

Because deletion also removes the items under the workspace, this is a destructive, all-or-nothing operation: there is no parameter to preserve select items or to delete the workspace shell while keeping its contents elsewhere.

## What it returns or changes

On success, the workspace and all items under it are removed from the tenant; the response body carries no additional data beyond confirming the request completed. The only input is the `workspaceId` path parameter identifying which workspace to remove — there are no optional parameters that change what gets deleted or how.

## Who can call it and at what scope

The effect is scoped to the single workspace identified by `workspaceId` — it does not affect other workspaces — but within that workspace the effect is total: the workspace and its items are removed for every member, not just for the caller. The caller must hold the *admin* workspace role on that workspace and the delegated scope Workspace.ReadWrite.All. Both user identities and service principal or managed identities are supported.

## Limitations

The operation is subject to Fabric's service rate limit; when exceeded, a 429 response is returned with a `Retry-After` header indicating how many seconds to wait before retrying. No other limitations are stated.
