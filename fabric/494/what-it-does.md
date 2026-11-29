---
plane: Fabric
spotultra_id: "494"
operation_id: Items_GetMountedDataFactoryDefinition
capability: data-factory/mounted-data-factory/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 494 — Items_GetMountedDataFactoryDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of a specific mounted data factory item, rather than just its summary properties. The definition contains the underlying reference to the actual Azure Data Factory the item is mounted from — specifically the `dataFactoryResourceId`, built from the Azure subscription ID, resource group, and factory name. This is the same structure used when creating or updating a mounted data factory's definition. Getting the definition does not include the item's sensitivity label. This is a long-running operation.

## What it returns or changes

The response is a `MountedDataFactoryDefinitionResponse` containing a `definition` object with a `format` (such as `MountedDataFactoryV1`) and `parts` — a list of definition parts, each with a `path` (for example `mountedDataFactory-content.json` or `.platform`), a base64-encoded `payload`, and a `payloadType`. The optional `format` query parameter lets the caller request the definition in a specific format. A successful call either returns 200 OK with the definition immediately, or 202 Accepted with `Location`, `x-ms-operation-id`, and `Retry-After` headers if retrieval is still in progress and must be tracked as a long-running operation. This is a read of definition content: it is invoked via POST as a long-running action and changes nothing.

## Who can call it and at what scope

The result is scoped to the single mounted data factory item named in the request within its workspace. The caller must have both read and write permissions for that mounted data factory. No "Required Delegated Scopes" section is documented for this operation specifically. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded it returns HTTP 429 with a `Retry-After` header. If the operation isn't supported for the requested item, the call fails with `OperationNotSupportedForItem`. Because this is a long-running operation, a 202 response requires polling before the definition is available. The sensitivity label is explicitly excluded from the returned definition.
