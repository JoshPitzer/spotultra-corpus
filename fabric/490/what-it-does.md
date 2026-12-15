---
plane: Fabric
spotultra_id: "490"
operation_id: Items_CreateMountedDataFactory
capability: data-factory/mounted-data-factory/create
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 490 — Items_CreateMountedDataFactory

## Operation

POST `/v1/workspaces/{workspaceId}/mountedDataFactories` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation mounts an existing Azure Data Factory in the specified Fabric workspace. Supply a display name and a definition with a `mountedDataFactory-content.json` part. Its decoded content must identify the existing factory by its Azure resource ID in `dataFactoryResourceId`.

This is a long-running operation: the workspace must be on a supported Fabric capacity for the creation to succeed.

## What it returns or changes

The request requires `displayName` and `definition.parts`. Each part carries `path`, `payload` and `payloadType`. The description, folder and sensitivity settings are optional. The service returns the new item with HTTP 201 or accepts provisioning with HTTP 202. For HTTP 202, follow the operation ID to confirm completion.

## Who can call it and at what scope

The effect is scoped to the single workspace named in the request — a new item is created in that workspace only, not tenant-wide. The caller must hold the contributor workspace role for that workspace. The required delegated scopes are MountedDataFactory.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The workspace must be on a supported Fabric capacity, per Microsoft Fabric license types, or creation fails. The service enforces a rate limit; when exceeded it returns HTTP 429 with a `Retry-After` header. This is a long-running operation, so a 202 response requires polling the operation status before the created item is confirmed. No preview or beta flag is stated.
