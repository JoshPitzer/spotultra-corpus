---
plane: Fabric
spotultra_id: "288"
operation_id: Items_GetEventstream
capability: eventstream/eventstream/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 288 — Items_GetEventstream

## 1. Confirming an eventstream's current display name and description

Someone has an eventstream's ID from a previous operation and wants to double-check its display name and description before referencing it in documentation or a follow-up call. Getting the eventstream by ID returns those properties directly.

## 2. Checking an eventstream's sensitivity label before further action

Before performing a sensitive operation, a caller needs to know whether a particular eventstream currently carries a sensitivity label. Getting the eventstream's properties surfaces the applied `sensitivityLabel`, if any.

## 3. Verifying an eventstream still exists before acting on it

An automated process is about to update or delete an eventstream by ID and wants to first confirm the item is still present and accessible. Getting the eventstream returns its properties on success or an ItemNotFound error if it's gone.
