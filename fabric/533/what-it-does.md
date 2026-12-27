---
plane: Fabric
spotultra_id: "533"
operation_id: Items_UpdateOntologyDefinition
capability: ontologies/ontology/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 533 — Items_UpdateOntologyDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation replaces the full definition of one specific ontology — its entity types, properties, relationships, and other definition parts — with a new definition supplied in the request. The update overrides the current definition entirely rather than merging changes into it. It does not affect the ontology's basic metadata such as its display name or description, and it does not affect its sensitivity label. This operation supports the long-running-operation (LRO) pattern, since applying a large definition can take time.

The request requires a `definition` object (the ontology's public definition, made of a `parts` array of base64-encoded content; leave its `format` out, because Fabric refuses `TMDL`). An optional `updateMetadata` query parameter controls whether the item's metadata is also updated if it's provided in the definition's `.platform` file.

## What it returns or changes

On synchronous completion, the response is `200 OK` with no described body. When the update takes longer, a `202 Accepted` response is returned instead, with `Location` and `x-ms-operation-id` headers for tracking the operation and a `Retry-After` header. This is a write: it replaces the ontology's stored definition content.

## Who can call it and at what scope

The effect is scoped to the single named ontology, not to the workspace or tenant. The caller must have *read and write* permissions for that ontology. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API is part of a Preview release. A `429` response includes a `Retry-After` header. Common error codes: `OperationNotSupportedForItem` and `CorruptedPayload`.
