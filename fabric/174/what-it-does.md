---
plane: Fabric
spotultra_id: "174"
operation_id: Items_UpdateCopyJobDefinition
capability: data-factory/copy-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 174 — Items_UpdateCopyJobDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full public definition of a specific CopyJob item, identified by `workspaceId` and `copyJobId`. The new definition is supplied in the request body as a `definition` object made up of a `format` and a `parts` array, where each part carries a `path`, a base64-encoded `payload`, and a `payloadType`. The call replaces the CopyJob's existing definition with the one supplied — it does not merge or patch individual fields within the definition, it overrides it.

Updating the definition does not affect the CopyJob's sensitivity label; the label is managed independently of the definition content. This operation supports long running operations (LRO): a request may complete immediately with a 200, or be accepted with a 202 and tracked to completion using the `Location`, `x-ms-operation-id`, and `Retry-After` response headers.

An optional `updateMetadata` query parameter controls whether the item's display-level metadata is also updated. When `updateMetadata` is true and a `.platform` file is included among the definition's parts, the item's metadata is updated from that file's contents; when omitted or false, only the definition content is replaced and the `.platform` file's metadata (if present) is not applied to the item.

## What it returns or changes

On a synchronous completion the operation returns 200 OK with no response body. On an asynchronous completion it returns 202 Accepted along with a `Location` header (the operation-status URL), an `x-ms-operation-id` header, and a `Retry-After` header indicating how long to wait before polling. The tenant-side change is that the target CopyJob's underlying definition (its activities, job mode, and other configuration carried in the definition parts) is replaced with the supplied definition. If `updateMetadata=true` and a `.platform` part is present, the item's metadata is also updated from that file's contents; the CopyJob's sensitivity label is left unchanged regardless.

## Who can call it and at what scope

This operation is caller-scoped to the single workspace item it targets — it does not act tenant-wide. The caller must have *read and write* permissions for the specific copy job. It requires the `CopyJob.ReadWrite.All` or `Item.ReadWrite.All` delegated scope. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header indicating how many seconds to wait before retrying. As a long-running operation, a 202 response requires polling the operation status using the returned `Location`/`x-ms-operation-id` and honoring the `Retry-After` interval. No preview/beta status or plan-tier restriction is stated for this operation.
