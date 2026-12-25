---
plane: Fabric
spotultra_id: "240"
operation_id: Items_UpdateDigitalTwinBuilder
capability: ontologies/digital-twin-builder/update
method: PATCH
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 240 — Items_UpdateDigitalTwinBuilder

## Operation

PATCH `/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the basic item-level metadata of one specific, already-existing Digital Twin Builder item — the Fabric item type used to model real-world entities and their relationships as an ontology. The request body accepts only `displayName` and `description`; there is no field in the request or response for the ontology/graph model content itself, so this operation cannot touch an item's definition. Changing the actual ontology content is handled by a separate definition-specific operation in this same item family. The item is identified by the `digitaltwinbuilderId` path parameter within the given `workspaceId`.

## What it returns or changes

A successful call returns `200 OK` with the updated `DigitalTwinBuilder` object, reflecting the new `displayName` and/or `description` alongside the item's other properties (`id`, `type`, `workspaceId`, `sensitivityLabel`). The tenant state change is limited to the named item's display name and/or description; nothing else about the item, including its ontology content, is altered by this call.

## Who can call it and at what scope

The write is scoped to the single named item, not the workspace or tenant. The caller must have *read and write* permissions for that digital twin builder. The required delegated scope is Item.ReadWrite.All. Only the user identity is supported; service principals and managed identities are not.

## Limitations

Digital Twin Builder is a Preview item type. A `429` response includes a `Retry-After` header. Common error codes include `ItemNotFound` and `InvalidRequest`. A name with a space is accepted here, although the create (fabric/237) refuses one. The description has a maximum length of 256 characters. Service principal and managed identity callers are not supported.
