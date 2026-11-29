---
plane: Fabric
spotultra_id: "248"
operation_id: Items_GetEnvironmentDefinition
capability: spark/environment/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 248 — Items_GetEnvironmentDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/environments/{environmentId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the public definition of one specific environment: the underlying content of its Spark libraries, Spark settings, and any other custom definition parts, rather than just its item-level metadata. Although it is a read of the environment's content, it is issued as an HTTP POST because it supports the long-running-operation (LRO) pattern — retrieval can complete immediately or run asynchronously depending on the size of the definition.

It takes only the `workspaceId` and `environmentId` path parameters and an optional `format` query parameter to select the definition format; no request body is required to call it. The sensitivity label applied to the environment is not included as part of the returned definition, and the operation is blocked outright for an environment that carries an encrypted sensitivity label.

## What it returns or changes

On synchronous completion, the response is `200 OK` with an `EnvironmentDefinitionResponse` containing a `definition` object: a `format` string and a `parts` array, where each part has a `path`, a base64-encoded `payload`, and a `payloadType`. When retrieval is asynchronous, a `202 Accepted` response is returned instead, with `Location` and `x-ms-operation-id` headers for tracking the operation and a `Retry-After` header. This is a read of content: it does not change any tenant state.

## Who can call it and at what scope

The read is scoped to the single named environment, not to the workspace or tenant. The caller must have *read and write* permissions for that environment. The required delegated scopes are Environment.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API is blocked for an environment with an encrypted sensitivity label. A 429 response includes a `Retry-After` header. The common error code `OperationNotSupportedForItem` can be returned. No request body is required — only path and optional `format` query parameters.
