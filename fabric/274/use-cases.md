---
plane: Fabric
spotultra_id: "274"
operation_id: Items_GetEventSchemaSet
capability: event-schema-sets/event-schema-set/get
method: GET
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 274 — Items_GetEventSchemaSet

## 1. Confirming an EventSchemaSet's current details

A support engineer troubleshooting a report of a missing or misconfigured EventSchemaSet has its ID from a ticket and needs to confirm its display name, description, and workspace before investigating further. Getting the item by ID returns its current properties directly.

## 2. Verifying a change took effect

After renaming or re-describing an EventSchemaSet, an automation script wants to confirm the change was applied correctly before continuing. Getting the item by ID and checking its `displayName` and `description` fields confirms the update.

## 3. Checking a sensitivity label before further processing

A governance tool processing a specific EventSchemaSet needs to know which sensitivity label, if any, is currently applied before deciding how to handle the item. Getting the item by ID returns its `sensitivityLabel` field along with its other properties.
