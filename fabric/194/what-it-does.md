---
plane: Fabric
spotultra_id: "194"
operation_id: Items_UpdateDataBuildToolJob
capability: data-factory/data-build-tool-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 194 — Items_UpdateDataBuildToolJob

## Operation

PATCH `/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of a single, existing DataBuildToolJob item in a Fabric workspace — specifically its display name and/or its description. The caller identifies the item to update by its workspace ID and its own item ID (`dataBuildToolJobId`), and supplies only the fields to change.

This operation does not touch the job's dbt content (definition); it changes the item's basic metadata only. Fields left out of the request body are left unchanged.

## What it returns or changes

This is a write operation: it changes the `displayName` and/or `description` of the specified DataBuildToolJob. `displayName` must follow the naming rules for the item type; `description` has a maximum length of 256 characters. On success it returns the updated `DataBuildToolJob` object reflecting the new values.

## Who can call it and at what scope

The effect is scoped to the single named DataBuildToolJob item — it changes only that item's properties, not other items or workspaces. The caller must have *read and write* permissions for that specific DataBuildToolJob. The required delegated scope is Item.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

DataBuildToolJob is currently in Preview. The endpoint is subject to the service's rate limit, returning a 429 with a `Retry-After` header when exceeded. The call fails with ItemNotFound if the item doesn't exist, or InvalidRequest if the update request is invalid.
