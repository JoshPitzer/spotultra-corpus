---
plane: Fabric
spotultra_id: "240"
operation_id: Items_UpdateDigitalTwinBuilder
capability: ontologies/digital-twin-builder/update
method: PATCH
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 240 — Items_UpdateDigitalTwinBuilder

## 1. Renaming an ontology item after a project scope change

A team's digital twin project expands beyond its original scope and the existing item name no longer fits. Updating the item's `displayName` gives it a name that matches its current use, without touching the ontology content already built inside it.

## 2. Adding a clearer description for future maintainers

An item was created quickly with no description, and a new team member joining the project can't tell what it's for at a glance. Updating the item's `description` field documents its purpose directly on the item.

## 3. Standardizing naming conventions across a workspace

A workspace administrator is enforcing a consistent naming pattern for all items. Updating a Digital Twin Builder item's display name to match the new convention brings it in line with the rest of the workspace's items, without needing to recreate or reconfigure the ontology itself.
