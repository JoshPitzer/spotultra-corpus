---
plane: Fabric
spotultra_id: "244"
operation_id: Items_CreateEnvironment
capability: spark/environment/create
method: POST
path: /v1/workspaces/{workspaceId}/environments
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 244 — Items_CreateEnvironment

## Operation

POST `/v1/workspaces/{workspaceId}/environments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new Environment item in the specified workspace. It requires a `displayName` for the new environment and optionally accepts a `description`, a `folderId` to place it in a specific workspace folder (the workspace root is used if omitted), a `sensitivityLabelSettings` block, and a `definition` containing the environment's initial Spark libraries, Spark settings, and other definition parts as inline base64 payloads.

The operation supports the long-running-operation (LRO) pattern: environment provisioning can complete immediately or run asynchronously, in which case the caller polls the returned operation location until it finishes.

## What it returns or changes

On synchronous completion, the response is `201 Created` with the new `Environment` object, including its generated `id`, `displayName`, `description`, `type`, and `workspaceId`. When provisioning is asynchronous, a `202 Accepted` response is returned instead, with `Location` and `x-ms-operation-id` headers pointing to the operation status, plus a `Retry-After` header indicating how long to wait before polling. This operation changes tenant state by adding a new environment item to the target workspace (and, if a definition is supplied, staging its initial Spark libraries and settings). What the definition holds has no effect until the environment is published with fabric/264.

## Who can call it and at what scope

The effect is scoped to the specified workspace: the new environment is created inside that workspace only. The caller must have a *contributor* workspace role. The required delegated scopes are Environment.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

To create an environment, the workspace must be on a supported Fabric capacity. A 429 response includes a `Retry-After` header. Common error codes include `InvalidItemType` (item type is invalid), `ItemDisplayNameAlreadyInUse` (item display name is already used), `CorruptedPayload` (the provided payload is corrupted), and `WorkspaceItemsLimitExceeded` (workspace item limit exceeded).
