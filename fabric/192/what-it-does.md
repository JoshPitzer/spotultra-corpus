---
plane: Fabric
spotultra_id: "192"
operation_id: Items_DeleteDataBuildToolJob
capability: data-factory/data-build-tool-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 192 — Items_DeleteDataBuildToolJob

## Operation

DELETE `/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation permanently deletes a single, specified DataBuildToolJob item from a Fabric workspace. The caller identifies the item to remove by its workspace ID and its own item ID (`dataBuildToolJobId`). A DataBuildToolJob is a preview Fabric item type representing a dbt (data build tool) job.

The operation is a straightforward delete: it removes the item and its associated definition content from the workspace. It does not list, filter, or affect any other DataBuildToolJob or item in the workspace.

## What it returns or changes

This is a write operation: it removes the specified DataBuildToolJob item from the workspace. On success it returns 200 OK with no response body — there is no return payload describing the deleted item. There are no optional parameters to alter the behavior; the only inputs are the workspace ID and the item ID identifying exactly what to delete.

## Who can call it and at what scope

The effect is scoped to the single named DataBuildToolJob item, within the workspace given in the path — it does not affect other items or other workspaces. The caller must have *write* permissions for that specific DataBuildToolJob. The required delegated scope is Item.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

DataBuildToolJob is currently in Preview. The endpoint is subject to the service's rate limit, returning a 429 with a `Retry-After` header when exceeded. If the specified item cannot be found, the call fails with ItemNotFound.
