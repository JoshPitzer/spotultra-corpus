---
plane: Fabric
spotultra_id: "740"
operation_id: Items_DeleteMonitoring
capability: monitoring/monitoring/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 740 — Items_DeleteMonitoring

## Operation

DELETE `/v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes a Monitoring item from a Fabric workspace.

## What it returns or changes

This operation changes state: the Monitoring item is removed from the workspace. It takes no request body, and a 200 response with no body means the deletion succeeded.

## Who can call it and at what scope

The call is scoped to one Monitoring item in a workspace. The caller needs write permission on the Monitoring item. Delegated scope: Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The Monitoring item is in Preview. The documented error `ItemNotFound` means the item was not found. A 429 response carries a `Retry-After` header. The spec says nothing about whether a deleted Monitoring item can be recovered.
