---
plane: Fabric
spotultra_id: "275"
operation_id: Items_UpdateEventSchemaSet
capability: event-schema-sets/event-schema-set/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 275 — Items_UpdateEventSchemaSet

## 1. Renaming an EventSchemaSet to match a new naming standard

A team adopts a new naming convention for Fabric items and needs to rename an existing EventSchemaSet to comply. Updating the item's `displayName` changes it without recreating the item or touching its content.

## 2. Correcting an inaccurate description

An EventSchemaSet's description no longer reflects what it's actually used for, and a maintainer wants to fix it so other team members understand its purpose. Updating the item's `description` field corrects the metadata in place.

## 3. Fixing a typo made during creation

Right after creating an EventSchemaSet, someone notices the display name has a typo. Updating the item's `displayName` corrects the mistake without needing to delete and recreate the item.
