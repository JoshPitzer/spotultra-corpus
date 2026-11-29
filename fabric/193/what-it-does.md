---
plane: Fabric
spotultra_id: "193"
operation_id: Items_GetDataBuildToolJob
capability: data-factory/data-build-tool-job/get
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 193 — Items_GetDataBuildToolJob

## Operation

GET `/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of a single, specific DataBuildToolJob item in a Fabric workspace. The caller identifies the item by its workspace ID and its own item ID (`dataBuildToolJobId`). A DataBuildToolJob is a preview Fabric item type representing a dbt (data build tool) job.

Unlike listing, which enumerates every DataBuildToolJob in a workspace, this operation targets exactly one already-identified item and returns its current metadata.

## What it returns or changes

The response is a single `DataBuildToolJob` object: its item ID, displayName, description, item type, workspaceId, folderId, applied tags, default identity, sensitivity label, and `properties.oneLakeRootPath` — the OneLake path to the job's root directory. There are no optional parameters that change what is returned; the workspace ID and item ID together determine exactly which item's properties come back. This is a read operation: no tenant state changes.

## Who can call it and at what scope

The result is scoped to the single named DataBuildToolJob item — it returns nothing about other items or other workspaces. The caller must have *read* permissions for that specific DataBuildToolJob. The required delegated scope is Item.Read.All or Item.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

DataBuildToolJob is currently in Preview. The endpoint is subject to the service's rate limit, returning a 429 with a `Retry-After` header when exceeded. If the specified item cannot be found, the call fails with ItemNotFound.
