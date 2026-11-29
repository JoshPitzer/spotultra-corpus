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

This operation creates a new mounted data factory item in the specified Fabric workspace. A mounted data factory is a Fabric item that represents an existing Azure Data Factory, attached into the workspace so it can be managed and discovered alongside other Fabric items. Creating one with a public definition supplies the resource reference (subscription, resource group, and factory name) that points at the already-existing Azure Data Factory being mounted.

This is a long-running operation: the workspace must be on a supported Fabric capacity for the creation to succeed.

## What it returns or changes

The request body requires `displayName` and optionally accepts `description` (up to 256 characters), `folderId` (the folder the item is created in; the workspace root is used if omitted), `definition` (the public definition, containing the `dataFactoryResourceId` pointing at the Azure Data Factory to mount), and `sensitivityLabelSettings`. On success the call either returns 201 Created with the new `MountedDataFactory` object immediately, or 202 Accepted with `Location`, `x-ms-operation-id`, and `Retry-After` headers if provisioning is still in progress and must be tracked as a long-running operation. The tenant state change is the addition of a new mounted data factory item to the workspace.

## Who can call it and at what scope

The effect is scoped to the single workspace named in the request — a new item is created in that workspace only, not tenant-wide. The caller must hold the contributor workspace role for that workspace. The required delegated scopes are MountedDataFactory.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The workspace must be on a supported Fabric capacity, per Microsoft Fabric license types, or creation fails. The service enforces a rate limit; when exceeded it returns HTTP 429 with a `Retry-After` header. This is a long-running operation, so a 202 response requires polling the operation status before the created item is confirmed. No preview or beta flag is stated.
