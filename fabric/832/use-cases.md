---
plane: Fabric
spotultra_id: "832"
operation_id: Items_GetMonitoringDefinition
capability: monitoring/monitoring/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 832 — Items_GetMonitoringDefinition

## 1. Exporting for source control

A team stores item definitions in Git. A script calls `fabric/832`, waits for the operation to complete, decodes each part's `payload`, and commits the files.

## 2. Copying a Monitoring setup to another workspace

An engineer exports the definition from one workspace with `fabric/832` and creates a matching item in another workspace with `fabric/829`, passing the same parts.

## 3. Editing the current definition

To change data collection settings, an engineer reads the current definition with `fabric/832`, edits the relevant part, and sends the full definition back with `fabric/833`.
