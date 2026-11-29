---
plane: Fabric
spotultra_id: "563"
operation_id: Items_UpdateReflex
capability: reflexes/reflex/update
method: PATCH
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 563 — Items_UpdateReflex

## 1. Renaming a Reflex item after a process is renamed

A monitored business process was renamed, and the Reflex item tracking it should reflect the new name so people browsing the workspace aren't confused. Updating the item's `displayName` keeps the item's name in sync with the process it monitors.

## 2. Refreshing an out-of-date description

A Reflex item's description no longer accurately explains what it monitors after its rules were expanded. Updating just the `description` field brings the item's documentation up to date without touching its actual configuration.

## 3. Standardizing naming across several existing Reflex items

A team adopts a naming convention for its Data Activator items and needs to rename several existing Reflex items to match. Updating each item's `displayName` in turn brings them all into line with the new convention.
