---
plane: Fabric
spotultra_id: "171"
operation_id: Items_UpdateCopyJob
capability: data-factory/copy-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 171 — Items_UpdateCopyJob

## Operation

PATCH `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of a single, existing CopyJob item identified by its workspace ID and copy job ID. It is a targeted metadata update: the caller sends only the fields to change, and the service applies them to the item that already exists.

The updatable properties are the CopyJob's display name and its description. The display name must follow the naming rules for the item type, and the description has a maximum length of 256 characters. Any field omitted from the request body is left unchanged. This operation does not touch the copy job's definition (its activities, mappings, or connections) — it only changes the item's identifying metadata.

## What it returns or changes

On success, the operation returns the updated CopyJob object, including its id, workspaceId, type, and the new displayName and/or description values that were applied. The change is applied directly to the tenant's stored item; there is no separate confirm or apply step.

The two request-body fields that can be set are displayName (the CopyJob's display name) and description (its description, up to 256 characters). Both are optional in the request; a caller can supply either or both.

## Who can call it and at what scope

This operation is scoped to the single CopyJob item identified in the path, within its workspace — it is not tenant-wide. The caller must have read and write permissions for the copy job being updated. The required delegated scopes are CopyJob.ReadWrite.All or Item.ReadWrite.All. It supports both user identities and service principal / managed identities.

## Limitations

The description field has a maximum length of 256 characters. The display name must follow the naming rules for the item type. If the target item does not exist, the request fails with ItemNotFound; an otherwise malformed update fails with InvalidRequest. If the service rate limit is exceeded, the request fails with 429 Too Many Requests and a Retry-After header indicating how long to wait before retrying.
