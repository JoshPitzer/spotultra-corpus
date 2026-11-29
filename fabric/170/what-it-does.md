---
plane: Fabric
spotultra_id: "170"
operation_id: Items_GetCopyJob
capability: data-factory/copy-job/get
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 170 — Items_GetCopyJob

## Operation

GET `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of a single copy job — a Data Factory item type that moves data from a source to a destination — identified by its workspace ID and its own item ID, both supplied as path parameters. It is a point lookup: given the two IDs, it returns that one item's metadata, not the copy job's underlying pipeline/mapping definition and not any list of other items.

## What it returns or changes

This is a read-only operation; it changes nothing. The response body is a CopyJob object containing: `id` (the item ID), `displayName`, `description`, `type` (the item type, `CopyJob`), `workspaceId`, `folderId` (the folder the item lives in), `sensitivityLabel` (the sensitivity label applied to the item, if any), `tags` (the list of tags applied to the item), and `defaultIdentity` (the principal — a user, service principal, service principal profile, security group, or the entire tenant — the item runs as by default). There are no optional query parameters; the only inputs are the two path identifiers.

## Who can call it and at what scope

The result is scoped to the specific copy job the caller requests, not tenant-wide: the caller must have *read* permissions for that copy job — an item-level permission governed by the caller's role on the containing workspace (a workspace role such as viewer or higher, or item-level read access). The required delegated scopes are `CopyJob.Read.All`, `CopyJob.ReadWrite.All`, `Item.Read.All`, or `Item.ReadWrite.All`. Supported identities are: user (yes), and service principal or managed identity (yes).

## Limitations

The service enforces a rate limit; when exceeded, it returns 429 with a `Retry-After` header stating how many seconds to wait before retrying. If the copy job doesn't exist or the caller lacks visibility into it, the request fails with `ItemNotFound`. None stated beyond these.
