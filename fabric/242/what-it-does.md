---
plane: Fabric
spotultra_id: "242"
operation_id: Items_UpdateDigitalTwinBuilderDefinition
capability: ontologies/digital-twin-builder/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 242 — Items_UpdateDigitalTwinBuilderDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation replaces the ontology/graph definition of one specific, already-existing Digital Twin Builder item with a new definition supplied in the request. The update fully overrides the current definition — it is a replace, not a merge. The new `definition` object, containing a `format` and a `parts` array of path/payload/payloadType entries, is required in the request body. An optional `updateMetadata` query parameter controls whether the item's display metadata (display name, description) should also be updated if it's provided in the `.platform` file within the supplied definition parts; when this is left false, only the ontology content itself changes. Because writing a new definition can take time, the operation supports the long-running-operation (LRO) pattern.

## What it returns or changes

On synchronous completion, the response is `200 OK` with no response body. When the update is asynchronous, a `202 Accepted` response is returned instead, with `Location` and `x-ms-operation-id` headers for tracking the operation and a `Retry-After` header. The tenant state change is the replacement of the named item's entire ontology/graph definition with the one supplied in the request; the item's sensitivity label is explicitly unaffected by this call.

## Who can call it and at what scope

The write is scoped to the single named item, not the workspace or tenant. The caller must have *read and write* permissions for that digital twin builder. The required delegated scope is Item.ReadWrite.All. Only the user identity is supported; service principals and managed identities are not.

## Limitations

Digital Twin Builder is a Preview item type. A `429` response includes a `Retry-After` header. Common error codes include `OperationNotSupportedForItem` and `CorruptedPayload` (the provided payload is corrupted). The call requires a `definition` in the request body; there is no partial-update path for definition content. Service principal and managed identity callers are not supported.
