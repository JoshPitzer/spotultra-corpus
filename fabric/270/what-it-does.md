---
plane: Fabric
spotultra_id: "270"
operation_id: Items_UpdateEnvironmentDefinition
capability: spark/environment/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 270 — Items_UpdateEnvironmentDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/environments/{environmentId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the staged definition of one specific environment — its Spark libraries, Spark settings, and other custom parts — with a new definition supplied in the request body. It replaces the definition entirely rather than merging in changes. Updating the definition does not affect the environment's sensitivity label. This operation supports the long-running-operation (LRO) pattern, so applying the new definition can complete immediately or run asynchronously.

If the new definition includes a `.platform` file and the `updateMetadata` query parameter is set to `true`, the item's metadata (such as display name) is updated using the metadata found in that `.platform` file.

## What it returns or changes

On synchronous completion, the response is `200 OK` with no response body. When the update runs asynchronously, a `202 Accepted` response is returned instead, with `Location` and `x-ms-operation-id` headers for tracking the operation and a `Retry-After` header. This operation changes tenant state: it overwrites the environment's staged definition (its Spark libraries, settings, and other definition parts) with the one supplied in the request. This staged definition is separate from what's currently live — a subsequent publish operation is what applies it.

## Who can call it and at what scope

The change is scoped to the single named environment, not to the workspace or tenant. The caller must have *read and write* permissions for that environment. The required delegated scopes are Environment.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header. Common error codes include `OperationNotSupportedForItem` (operation not supported for the requested item) and `CorruptedPayload` (the provided payload is corrupted). The request body's `definition` field is required.
