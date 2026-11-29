---
plane: Fabric
spotultra_id: "832"
operation_id: Items_GetMonitoringDefinition
capability: monitoring/monitoring/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 832 — Items_GetMonitoringDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets the definition of a Monitoring item: its configuration as a list of parts in the `MonitoringV1` format. The sensitivity label is not part of the definition.

The optional `format` query parameter names the definition format to return.

## What it returns or changes

This operation reads the definition and does not change it. The response has a `definition` with `format` and `parts`, each part holding `path`, `payload` and `payloadType`. It is long-running: a 200 response returns the definition directly; a 202 response means retrieval is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers for tracking, and the final result is the definition.

## Who can call it and at what scope

The call is scoped to one Monitoring item in a workspace. Although it reads, the caller needs read and write permissions on the Monitoring item. Delegated scope: Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The Monitoring item is in Preview. When an encrypted sensitivity label protects the item, the caller must hold usage rights, set up in Microsoft Purview, that permit removing that label. The documented error `OperationNotSupportedForItem` signals that the item does not support this operation. A 429 response carries a `Retry-After` header.
