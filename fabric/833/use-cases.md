---
plane: Fabric
spotultra_id: "833"
operation_id: Items_UpdateMonitoringDefinition
capability: monitoring/monitoring/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 833 — Items_UpdateMonitoringDefinition

## 1. Changing the collection destination

An engineer reads the current definition with `fabric/832`, changes the source and destination mapping in the data collection settings, and sends it back with `fabric/833`. Because collection uses the stored settings, they then call `fabric/831` if collection is not already on.

## 2. Deploying from Git

A release pipeline takes a Monitoring definition from the repository and applies it with `fabric/833` and `updateMetadata=true`, so the `.platform` file also updates the item's metadata.

## 3. Turning on the Operations Agent

A team adds an `operationsAgent` object with `enabled` set to true, alongside the existing data collection settings, and applies it with `fabric/833`. They note that once enabled it cannot be turned off through this operation.
