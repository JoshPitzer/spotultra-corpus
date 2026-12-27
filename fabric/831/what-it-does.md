---
plane: Fabric
spotultra_id: "831"
operation_id: DataCollection_Enable
capability: monitoring/monitoring/enable-data-collection
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/enableDataCollection
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 831 — DataCollection_Enable

## Operation

POST `/v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/enableDataCollection` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Turns on data collection for a Monitoring item, using the data collection settings already in its definition, and sets its read-only data collection state to `Enabled`.

## What it returns or changes

This operation changes the item's data collection state. It takes no request body, and a 200 response with no body means success. Enabling an item whose collection is already enabled succeeds without making changes. To change what is collected or where it is routed, the definition must be updated instead.

## Who can call it and at what scope

The call is scoped to one Monitoring item in a workspace. The caller needs write permission on the Monitoring item and the admin workspace role. Delegated scope: Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The Monitoring item is in Preview. Only one Monitoring item in a workspace can collect data: if another item is already enabled, the call fails with `WSMDataCollectionAlreadyEnabledInWorkspace` (HTTP 409), the other item stays enabled, and that item must be disabled first. An item without data collection settings in its definition is refused with `WSMDataCollectionNotConfigured` (HTTP 422). `ItemNotFound` means the item was not found. A 429 response carries a `Retry-After` header.
