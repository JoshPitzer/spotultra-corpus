---
plane: Fabric
spotultra_id: "658"
operation_id: Items_CreateWarehouse
capability: warehouse/warehouse/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouses
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 658 — Items_CreateWarehouse

## Spec source

`tools/sources/authoring/warehouse/actions/warehouse.json` — the operation located by `"x-spotultra-spotultra-id": "658"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/warehouse.json` (spec record)

Permissions: the caller must have a contributor workspace role. (`paths["/v1/workspaces/{workspaceId}/warehouses"]["post"].description`)
Required Delegated Scopes: Warehouse.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/warehouses"]["post"].description`)
Limitations: "To create a warehouse the workspace must be on a supported Fabric capacity." (`paths["/v1/workspaces/{workspaceId}/warehouses"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/items/create-warehouse

Creates a warehouse in the specified workspace. This API supports long running operations (LRO).
Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouses`.
Request body fields: `displayName` (required), the warehouse's display name, which has to obey the naming rules for its item type; `description` (optional, max length 256 characters); `folderId` (optional), where omitting it or passing null makes the workspace itself the warehouse's folder; `creationPayload` (optional, `WarehouseCreationPayload`), which cannot be combined with `definition` in one request and contains a `collationType` of either `Latin1_General_100_BIN2_UTF8` (default, case-sensitive) or `Latin1_General_100_CI_AS_KS_WS_SC_UTF8` (case-insensitive); `sensitivityLabelSettings` (optional).
Responses: 201 Created returns the new `Warehouse` object. 202 Accepted indicates the warehouse provisioning is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
Response 429 indicates the service rate limit was exceeded and returns a `Retry-After` header.
Other status codes include common error codes: `InvalidItemType - Item type is invalid.`, `ItemDisplayNameAlreadyInUse - Item display name is already used.`, `CorruptedPayload - The provided payload is corrupted.`, `WorkspaceItemsLimitExceeded - Workspace item limit exceeded.`

## Upstream change

The spec copy was brought to `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+definition.format]`
- `body.members[+definition.parts]`
- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, creates with a SQL project and with a dacpac succeeded, and SQL queries found their tables and views. A create with a collation and a definition together was refused with 400 `RequestWithDefinitionAndCreationPayloadNotSupported`.
