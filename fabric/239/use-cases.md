---
plane: Fabric
spotultra_id: "239"
operation_id: Items_GetDigitalTwinBuilder
capability: ontologies/digital-twin-builder/get
method: GET
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 239 — Items_GetDigitalTwinBuilder

## 1. Confirming an item's current name before referencing it elsewhere

A developer building an automation script needs to double-check the exact display name of a Digital Twin Builder item before referencing it in documentation. Getting the item by its ID returns its current `displayName` and `description`.

## 2. Verifying an item still exists after a prior operation

After running a script that was supposed to create or modify a Digital Twin Builder item, an engineer wants to confirm it's actually present and in the expected state. Getting the item by its ID confirms existence and returns its current basic properties.

## 3. Checking an item's sensitivity label before sharing it

Before granting a colleague access to a workspace item, a data owner wants to confirm what sensitivity label, if any, is applied to a specific Digital Twin Builder item. Getting the item's properties surfaces its `sensitivityLabel` field.
