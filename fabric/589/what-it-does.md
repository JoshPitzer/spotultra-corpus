---
plane: Fabric
spotultra_id: "589"
operation_id: Items_CreateSnowflakeDatabase
capability: databases/snowflake-database/create
method: POST
path: /v1/workspaces/{workspaceId}/snowflakeDatabases
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 589 — Items_CreateSnowflakeDatabase

## Operation

POST `/v1/workspaces/{workspaceId}/snowflakeDatabases` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new Snowflake Database item in the specified Fabric workspace. A Snowflake Database item stores Iceberg tables created from a Snowflake account, and this call is how such an item comes into existence in a workspace for the first time. The caller supplies a display name and exactly one of two things: a creation payload naming the Snowflake database and connection to use, or a full definition of the item's underlying parts.

Because provisioning a Snowflake Database can take time, this operation supports long-running operations: the server can respond immediately with the created item, or it can accept the request and return a status the caller polls until provisioning finishes.

## What it returns or changes

On success this operation adds a new Snowflake Database item to the target workspace. A 201 response returns the created `SnowflakeDatabase` object with its assigned ID, display name, description, type, workspace ID, and sensitivity label. A 202 response means provisioning is still in progress; the response carries a `Location` header, an `x-ms-operation-id`, and a `Retry-After` value so the caller can track completion. The `creationPayload` (Snowflake database name and connection ID) determines what Snowflake source the new item connects to; the `definition` supplies the item's part files directly; `sensitivityLabelSettings` applies a sensitivity label at creation time.

## Who can call it and at what scope

This is a write that changes state within the target workspace only — it is caller-scoped to that workspace, not tenant-wide. The caller must hold a contributor workspace role on the workspace. The required delegated scope is Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit and returns 429 Too Many Requests with a `Retry-After` header when exceeded. Item type must be valid (InvalidItemType), the display name must not already be in use within the workspace (ItemDisplayNameAlreadyInUse), and the payload must be well-formed (CorruptedPayload). A request needs either `creationPayload` or `definition`, not both: Fabric refused a create with both (`RequestWithDefinitionAndCreationPayloadNotSupported`) and a create with neither (`InvalidInput`). No preview/beta or plan restrictions are stated.
