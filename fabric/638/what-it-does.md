---
plane: Fabric
spotultra_id: "638"
operation_id: Items_CreateUserDataFunction
capability: user-data-functions/user-data-function/create
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 638 — Items_CreateUserDataFunction

## Operation

POST `/v1/workspaces/{workspaceId}/userDataFunctions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new User Data Function item in the specified workspace. A User Data Function is a Fabric item type that hosts a collection of user-authored functions; this call provisions the item itself, optionally supplying its public code definition at creation time rather than leaving it empty for a later definition upload.

The request requires only a display name. It can also carry a description, a public definition (the function's code, as one or more base64-encoded parts with a format and a path), and sensitivity label settings to apply to the new item. Because provisioning can take time, this operation supports long-running operations: the service can return the created item immediately, or accept the request and report that provisioning is still in progress, to be tracked to completion separately.

## What it returns or changes

On immediate success (`201 Created`), the response is the created `UserDataFunction` item, including its assigned `id`, `displayName`, `description`, item `type`, `workspaceId`, and `sensitivityLabel`. On `202 Accepted`, the UserDataFunction is still provisioning; the response carries a `Location` header pointing at the operation status, an `x-ms-operation-id`, and a `Retry-After` header indicating how long to wait before checking again. The call adds a new item to the target workspace; supplying a `definition` also seeds that new item with code content at creation, and supplying `sensitivityLabelSettings` applies a sensitivity label to it.

## Who can call it and at what scope

The effect is scoped to the workspace named in the request: a new User Data Function item is created in that one workspace, not tenant-wide. The caller must have at least a *contributor* workspace role, and must hold the `Item.ReadWrite.All` delegated scope. Only the user identity is supported; service principals and managed identities are not supported for this operation.

## Limitations

The workspace must be on a supported Fabric capacity for the creation to succeed. Common error codes: `InvalidItemType` — item type is invalid; `ItemDisplayNameAlreadyInUse` — item display name is already used; `CorruptedPayload` — the provided payload is corrupted; `WorkspaceItemsLimitExceeded` — workspace item limit exceeded. A `429 Too Many Requests` response returns a `Retry-After` header.
