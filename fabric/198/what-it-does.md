---
plane: Fabric
spotultra_id: "198"
operation_id: Items_UpdateDataBuildToolJobDefinition
capability: data-factory/data-build-tool-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 198 — Items_UpdateDataBuildToolJobDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full definition — the dbt content (files) — of a specific, existing DataBuildToolJob item with a new definition supplied by the caller. The caller identifies the target item by its workspace ID and item ID and provides the complete new `definition`, made up of parts with a path and a base64-encoded payload each.

Files left out are deleted. In the content part, `dbt-content.json`, `profile` and `project` stay when they are left out. An optional `updateMetadata` flag lets the caller also refresh the item's metadata from a `.platform` file included among the definition's parts, if one is provided. Updating the definition does not affect the item's sensitivity label. Because applying a new definition can take time, this operation supports long-running operations: it can complete immediately or be accepted for asynchronous processing that the caller polls to completion.

## What it returns or changes

This is a write operation: it replaces the DataBuildToolJob's definition content with the one supplied in the request. On immediate success (200) there is no response body. On 202, the update continues asynchronously, and the response carries `Location`, `x-ms-operation-id`, and `Retry-After` for polling. The `updateMetadata` query parameter, when true and a `.platform` file part is present, also updates the item's metadata (such as display name) from that file's contents.

## Who can call it and at what scope

The effect is scoped to the single named DataBuildToolJob item — it replaces only that item's definition, not other items or workspaces. The caller must have *read and write* permissions for that specific DataBuildToolJob. The required delegated scope is Item.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

DataBuildToolJob is currently in Preview. The endpoint is subject to the service's rate limit, returning a 429 with a `Retry-After` header when exceeded. The call fails with OperationNotSupportedForItem if the operation isn't supported for the requested item, or CorruptedPayload if the supplied payload is corrupted. The item's sensitivity label is unaffected by this operation.
