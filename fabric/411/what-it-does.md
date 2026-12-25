---
plane: Fabric
spotultra_id: "411"
operation_id: Items_CreateLakehouse
capability: lakehouse/lakehouse/create
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 411 — Items_CreateLakehouse

## Operation

POST `/v1/workspaces/{workspaceId}/lakehouses` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a new lakehouse item inside a specified workspace. At minimum, the caller supplies a display name; the lakehouse is provisioned with the workspace as its folder by default, or in a named folder if a folder ID is given. The lakehouse can optionally be created as schema-enabled through a creation payload, or created together with a public definition (a set of part files such as `lakehouse.metadata.json`, `shortcuts.metadata.json`, `data-access-roles.json`, and a `.platform` file) so that shortcuts, schema settings, and data access roles are established as part of creation. Send the creation payload or the definition, not both. A sensitivity label and label-apply strategy can also be set at creation time.

This is a long-running operation: because provisioning a lakehouse (and its OneLake storage and SQL analytics endpoint) can take time, the service may return the created item immediately or accept the request and continue provisioning asynchronously.

## What it returns or changes

Creates a new lakehouse item in the target workspace, changing workspace state. On immediate success, the response is the newly created lakehouse item — its `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel`. When provisioning takes longer, the service instead returns an accepted response with a `Location` header pointing at the operation status, an `x-ms-operation-id` for tracking, and a `Retry-After` interval. Optional request fields that shape the outcome: `description` (up to 256 characters), `folderId` (placement within the workspace), `creationPayload` (for example enabling schemas), `definition` (a public definition to seed the new lakehouse with shortcuts, metadata, and access roles), and `sensitivityLabelSettings` (the label to apply and whether to fail or proceed if it can't be applied).

## Who can call it and at what scope

The effect is scoped to the single workspace named in the request — a new lakehouse is added to that workspace only, never tenant-wide. The caller must hold at least the *contributor* role on the workspace, and must present the delegated scope `Lakehouse.ReadWrite.All` or `Item.ReadWrite.All`. Both user identities and service principals or managed identities are supported.

## Limitations

The display name must follow the naming rules for the item type, and it must be unique in the workspace — an `ItemDisplayNameAlreadyInUse` error results if it is not. A workspace has an item limit that can be exceeded (`WorkspaceItemsLimitExceeded`). Schema-enabled lakehouse creation via `creationPayload.enableSchemas` is called out as a preview capability tied to the `LakehouseCreationPayload` object. The service enforces a rate limit and returns a `Retry-After` header on a 429 response when it is exceeded. A request with both `definition` and `creationPayload` is refused with `RequestWithDefinitionAndCreationPayloadNotSupported`.
