---
plane: Fabric
spotultra_id: "168"
operation_id: Items_CreateCopyJob
capability: data-factory/copy-job/create
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
note: After a refused create, the name can stay taken for about a minute, although no item has it: the answer is then `ItemDisplayNameNotAvailableYet` with a `Retry-After`. Wait and send it again, more than once if needed.
---

# Fabric 168 — Items_CreateCopyJob

## Operation

POST `/v1/workspaces/{workspaceId}/copyJobs` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new CopyJob item in a specified Fabric workspace. A CopyJob is a Data Factory item type used to move data between sources and destinations. At minimum, creating one requires only a `displayName`; the new item is placed at the workspace root unless a `folderId` is given, in which case it is created inside that folder instead.

A CopyJob can optionally be created with a public `definition` — the structured configuration (made of one or more base64-encoded parts, such as the job's activities and platform metadata) that determines what the copy job actually does. Supplying a definition at creation time produces a fully configured copy job in one call; omitting it creates an empty CopyJob item that can be configured afterward. An optional `sensitivityLabelSettings` value can also be applied to label the new item.

This operation supports long-running operations: Fabric may respond immediately with the created item, or it may accept the request and continue provisioning the CopyJob asynchronously, in which case the response must be tracked to completion.

## What it returns or changes

This operation changes tenant state: it creates a new CopyJob item in the target workspace. On synchronous completion it returns the created `CopyJob` object, including its generated `id`, `displayName`, `description`, `type` (`CopyJob`), `workspaceId`, and (if applied) `sensitivityLabel`. On asynchronous completion it instead returns a `202 Accepted` response carrying a `Location` header, an `x-ms-operation-id`, and a `Retry-After` value, which are used to poll the long-running operation until the CopyJob has finished provisioning.

## Who can call it and at what scope

The effect is caller-scoped: it creates one CopyJob inside the single workspace identified by `workspaceId`, never tenant-wide. The caller must hold a *contributor* workspace role on that workspace. The required delegated scopes are `CopyJob.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

To create a CopyJob, the workspace must be on a supported Fabric capacity. This operation supports long-running operations, so provisioning may not complete synchronously. A 429 response indicates the service rate limit was exceeded, with a `Retry-After` header stating how long to wait before retrying. Documented error codes include `InvalidItemType` (the item type is invalid), `ItemDisplayNameAlreadyInUse` (the display name is already used in the workspace), and `CorruptedPayload` (the provided definition payload is corrupted). After a refused create, its name can stay taken for a while, although no item has it: the answer is then `ItemDisplayNameNotAvailableYet` with a `Retry-After`, and one wait may not be enough.
