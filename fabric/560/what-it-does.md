---
plane: Fabric
spotultra_id: "560"
operation_id: Items_CreateReflex
capability: reflexes/reflex/create
method: POST
path: /v1/workspaces/{workspaceId}/reflexes
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 560 — Items_CreateReflex

## Operation

POST `/v1/workspaces/{workspaceId}/reflexes` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new Reflex item — the Fabric item type behind Fabric Activator (Data Activator), which holds the configuration to connect to data, monitor conditions, and trigger actions — in the specified workspace. At minimum it requires a `displayName`; a `description`, a target `folderId`, sensitivity label settings, and the Reflex's own definition content can all be supplied at creation time instead of being added afterward.

Because provisioning a new item can take time, this API supports long-running operations: the service may return the created item immediately, or it may accept the request and continue provisioning in the background, in which case the operation's progress is tracked separately using the returned operation ID.

## What it returns or changes

This is a write operation: it adds a new Reflex item to the target workspace. On synchronous completion (`201 Created`) the response is the created `Reflex` object, including its generated `id`, `displayName`, `description`, `type` (`Reflex`), `workspaceId`, and `sensitivityLabel` if one was applied. On asynchronous acceptance (`202 Accepted`) the response instead carries a `Location` header and an `x-ms-operation-id` header identifying the long-running operation to poll, plus a `Retry-After` header. Supplying a `definition` at creation time provisions the Reflex with that definition already in place rather than an empty one.

## Who can call it and at what scope

The effect is scoped to the target workspace: the caller must hold at least the *contributor* workspace role on it. The required delegated scopes are Reflex.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The target workspace must be on a supported Fabric capacity; creation fails otherwise. A `429 Too Many Requests` response is returned if the service rate limit is exceeded, with a `Retry-After` header. Other documented error codes: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, and `WorkspaceItemsLimitExceeded`.
