---
plane: Fabric
spotultra_id: "803"
operation_id: Items_UpdateMonitoring
capability: monitoring/monitoring/update
method: PATCH
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 803 — Items_UpdateMonitoring

## 1. Renaming to a team convention

A platform team adopts a naming convention. A script lists Monitoring items with `fabric/782` and calls `fabric/803` to set a new `displayName` on each one that doesn't match.

## 2. Recording ownership in the description

An administrator updates a Monitoring item's `description` with `fabric/803` to name the owning team and the purpose, then confirms it with `fabric/783`.

## 3. Separating metadata from configuration changes

An engineer needs to rename an item and change what it collects. They rename it with `fabric/803` and send the new data collection settings with `fabric/833`, since this operation cannot change the definition.
