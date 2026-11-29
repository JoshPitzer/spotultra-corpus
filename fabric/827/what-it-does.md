---
plane: Fabric
spotultra_id: "827"
operation_id: Items_BulkImportItemDefinitions
capability: fabric-items/bulk/import-definitions
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkImportDefinitions
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 827 — Items_BulkImportItemDefinitions

## Operation

POST `/v1/workspaces/{workspaceId}/items/bulkImportDefinitions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Imports the definitions of many items into a workspace in one call, creating items that do not exist yet and updating those that do.

The body takes `definitionParts` (each with `path`, a Base64 `payload` and `payloadType` `InlineBase64`) and optional `options`: `allowPairingByName` (pair an imported item that has no logical id with an existing item of the same display name and type; default false), `itemOptionsByLogicalId` (per-item options keyed by logical id) and, in beta only, `deploymentPlan` (a reference to a deployment plan item that orders the deployment and runs its pre- and post-deployment actions). This is the released version of the import that was offered earlier as a beta.

## What it returns or changes

Creates or updates items in the workspace. It is long-running: a 200 response carries the result directly, while a 202 returns `Location`, `x-ms-operation-id` and `Retry-After` headers for tracking. The result lists `importItemDefinitionsDetails`, one entry per item with `itemId`, `itemDisplayName`, `itemType`, `itemLogicalId`, `operationType` (`Create` or `Update`) and `operationStatus` (`Succeeded`, `Failed` or `SucceededDespiteFailures`).

## Who can call it and at what scope

Scoped to the workspace in the path. The caller needs a *contributor* or higher workspace role and read and write permission on every item being updated. Delegated scope: Item.ReadWrite.All. Users are supported; service principals and managed identities only when every item involved supports service principals.

## Limitations

The import itself is generally available, but deployment plan support is a Beta release: it is accepted only when the `beta` query parameter is `true`, it is for evaluation and development, and it is not recommended for production. The spec says only the `ByLogicalId` reference type is currently supported for the deployment plan. The maximum request payload is 128 MB. If the request involves Fabric item types, the workspace must be on a Fabric capacity (F SKU, including Fabric Trial); Power BI Premium capacity covers only Power BI items. Errors include `DuplicateDisplayNameAndType`, `DependenciesCouldNotBeResolved` and `InvalidFilesPath`. Throttling: the Unified Quota for Platform APIs allows 500 calls per minute and this API 10 calls per minute; a 429 response carries `Retry-After`.
