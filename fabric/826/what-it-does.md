---
plane: Fabric
spotultra_id: "826"
operation_id: Items_BulkExportItemDefinitions
capability: fabric-items/bulk/export-definitions
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkExportDefinitions
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 826 — Items_BulkExportItemDefinitions

## Operation

POST `/v1/workspaces/{workspaceId}/items/bulkExportDefinitions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Exports the definitions of many items in a workspace in one call, either every supported item or a chosen list of items.

Set `mode` to `All` to export every supported item the caller can read and write, or to `Selective` and give the item ids in `items`. This is the released version of the export that was offered earlier as a beta.

## What it returns or changes

A read; no item changes. It is long-running: a 200 response carries the result directly, while a 202 response returns `Location`, `x-ms-operation-id` and `Retry-After` headers to track the operation and fetch the result. The result has `itemDefinitionsIndex` (per item, its `id` and the `rootPath` of its definition) and `definitionParts` (each with `path`, a Base64 `payload` and `payloadType` `InlineBase64`).

## Who can call it and at what scope

Scoped to the workspace in the path. The caller needs a *contributor* or higher workspace role. With `All`, only items the caller has both read and write permission on are exported; with `Selective`, the caller needs read and write permission on every listed item. Delegated scope: Item.ReadWrite.All. Users are supported; service principals and managed identities only when every item involved supports service principals.

## Limitations

The maximum request payload is 128 MB. If the request involves Fabric item types, the workspace must be on a Fabric capacity (F SKU, including Fabric Trial); Power BI Premium capacity covers only Power BI items. Errors include `ItemReferencedMoreThanOnce` and `ItemsHaveProtectedLabels`. Throttling: the Unified Quota for Platform APIs allows 500 calls per minute and this API 10 calls per minute; a 429 response carries `Retry-After`.
