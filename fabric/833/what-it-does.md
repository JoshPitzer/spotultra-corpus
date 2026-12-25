---
plane: Fabric
spotultra_id: "833"
operation_id: Items_UpdateMonitoringDefinition
capability: monitoring/monitoring/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 833 — Items_UpdateMonitoringDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Replaces the definition of a Monitoring item, such as its data collection settings, with the parts supplied in the request. The item's sensitivity label is not affected.

The request body holds a `definition` with optional `format` and required `parts` (`path`, `payload`, `payloadType`). With `updateMetadata=true` and a `.platform` part included, the item's metadata is also updated from that file.

## What it returns or changes

This operation changes the item's definition. It is long-running: a 200 response means the update is done; a 202 response means it is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers for tracking.

## Who can call it and at what scope

The call is scoped to one Monitoring item in a workspace. The caller needs read and write permissions on the Monitoring item. Delegated scope: Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The Monitoring item is in Preview. The optional `dataCollectionSettings` array must hold exactly one complete source and destination mapping when present. Once set, the Eventhouse mode and the linked parent Monitoring reference cannot be changed or removed. The optional `operationsAgent` object needs `dataCollectionSettings` and an explicit `enabled` value; the Operations Agent can be enabled later but, once enabled, cannot be disabled or removed. Documented errors: `OperationNotSupportedForItem`, `CorruptedPayload`, `WSMAlmInvalidDefinition` (HTTP 400) and `WSMDefinitionImmutableProperty` (documented as HTTP 409; the service answered 400). A 429 response carries a `Retry-After` header.
