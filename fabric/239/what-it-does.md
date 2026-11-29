---
plane: Fabric
spotultra_id: "239"
operation_id: Items_GetDigitalTwinBuilder
capability: ontologies/digital-twin-builder/get
method: GET
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 239 — Items_GetDigitalTwinBuilder

## Operation

GET `/v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the basic item-level properties of one specific, already-identified Digital Twin Builder item — the Fabric item type used to model real-world entities and their relationships as an ontology. It does not return the ontology/graph model content itself; it returns the item's own metadata such as its name and description. The item is identified by the `digitaltwinbuilderId` path parameter within the given `workspaceId`. The call takes no request body and no optional query parameters.

## What it returns or changes

A successful call returns `200 OK` with a `DigitalTwinBuilder` object containing the item's `id`, `displayName`, `description`, `type` (`DigitalTwinBuilder`), `workspaceId`, `folderId`, any applied `tags`, `defaultIdentity`, and `sensitivityLabel`. This is a read-only call — no tenant state changes.

## Who can call it and at what scope

The read is scoped to the single named item, not the workspace or tenant. The caller must have *read* permissions for that digital twin builder. The required delegated scopes are Item.Read.All or Item.ReadWrite.All. Only the user identity is supported; service principals and managed identities are not.

## Limitations

Digital Twin Builder is a Preview item type. A `429` response includes a `Retry-After` header. The common error code `ItemNotFound` can be returned when the item doesn't exist. Service principal and managed identity callers are not supported.
