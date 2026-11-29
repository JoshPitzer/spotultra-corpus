---
plane: Fabric
spotultra_id: "830"
operation_id: DataCollection_Disable
capability: monitoring/monitoring/disable-data-collection
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/disableDataCollection
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 830 — DataCollection_Disable

## Operation

POST `/v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/disableDataCollection` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Turns off data collection for a Monitoring item, setting its read-only data collection state to `Disabled`. The item's data collection settings in its definition are kept.

## What it returns or changes

This operation changes the item's data collection state. It takes no request body, and a 200 response with no body means success. Disabling an item whose collection is already disabled succeeds without making changes.

## Who can call it and at what scope

The call is scoped to one Monitoring item in a workspace. The caller needs write permission on the Monitoring item and the admin workspace role. Delegated scope: Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The Monitoring item is in Preview. The documented error `ItemNotFound` means the item was not found. A 429 response carries a `Retry-After` header.
