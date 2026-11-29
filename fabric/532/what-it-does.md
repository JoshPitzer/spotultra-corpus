---
plane: Fabric
spotultra_id: "532"
operation_id: Items_GetOntologyDefinition
capability: ontologies/ontology/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 532 — Items_GetOntologyDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of one specific ontology: the underlying entity types, properties, relationships, and other definition parts that make up the ontology's content, rather than just its item-level metadata (name, description). Although it is a read of the ontology's content, it is issued as an HTTP POST because it supports the long-running-operation (LRO) pattern — retrieval can complete immediately or run asynchronously depending on the size of the definition.

It takes only the `workspaceId` and `ontologyId` path parameters and an optional `format` query parameter to select the definition format; no request body is required to call it. The sensitivity label applied to the ontology is not included as part of the returned definition, and the operation is blocked outright for an ontology that carries an encrypted sensitivity label.

## What it returns or changes

On synchronous completion, the response is `200 OK` with an `OntologyDefinitionResponse` containing a `definition` object: a `format` string and a `parts` array, where each part has a `path`, a base64-encoded `payload`, and a `payloadType`. When retrieval is asynchronous, a `202 Accepted` response is returned instead, with `Location` and `x-ms-operation-id` headers for tracking the operation and a `Retry-After` header. This is a read of content: it does not change any tenant or workspace state.

## Who can call it and at what scope

The read is scoped to the single named ontology, not to the workspace or tenant. The caller must have *read and write* permissions for that ontology. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API is blocked for an ontology with an encrypted sensitivity label. A `429` response includes a `Retry-After` header. The common error code `OperationNotSupportedForItem` can be returned. No request body is required — only path and optional `format` query parameters.
