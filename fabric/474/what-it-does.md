---
plane: Fabric
spotultra_id: "474"
operation_id: Items_ListMLModels
capability: ml/ml-model/list
method: GET
path: /v1/workspaces/{workspaceId}/mlModels
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 474 — Items_ListMLModels

## Operation

GET `/v1/workspaces/{workspaceId}/mlModels` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the ML Model items that exist in a specified Fabric workspace. An ML Model, in Fabric's item model, is a registered/versioned machine learning model item (item type `MLModel`) that lives in a workspace alongside other items such as notebooks, lakehouses, or experiments. This operation enumerates those model items; it does not return anything about the training runs, metrics, or experiments that produced them.

By default the listing is recursive: it returns ML Models found in the workspace and in its nested folders. The caller can narrow the listing to a specific folder with `rootFolderId`, or restrict it to a single folder level (rather than nested folders) with `recursive=false`. The response supports pagination via `continuationToken`.

## What it returns or changes

This is a read-only operation; it changes no tenant state. Each returned `MLModel` object includes the item `id`, `displayName`, `description`, `type` (`MLModel`), the owning `workspaceId`, and optionally `folderId`, applied `tags`, `defaultIdentity`, and `sensitivityLabel`. The `recursive` parameter controls whether nested folders are included (default true); `rootFolderId` scopes the listing to items under a specific folder ID instead of the workspace root; `continuationToken` retrieves the next page of results when more remain.

## Who can call it and at what scope

Results are scoped to the single workspace identified by `workspaceId`; this is not a tenant-wide listing. The caller must have a *viewer* workspace role on that workspace. The required delegated scopes are `Workspace.Read.All` or `Workspace.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — no.

## Limitations

This API supports pagination via `continuationToken`/`continuationUri`. A 429 response includes a `Retry-After` header. The documented error code `InvalidItemType` indicates an invalid item type was requested. No plan or preview restrictions are stated for this operation.
