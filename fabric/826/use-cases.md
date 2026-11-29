---
plane: Fabric
spotultra_id: "826"
operation_id: Items_BulkExportItemDefinitions
capability: fabric-items/bulk/export-definitions
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkExportDefinitions
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 826 — Items_BulkExportItemDefinitions

## 1. Backing up a whole workspace

A team wants a nightly snapshot of its workspace content. A job calls this operation with `mode` set to `All`; when it gets a 202 it polls fabric/91 until the operation finishes and then reads the definitions with fabric/92, storing `itemDefinitionsIndex` and `definitionParts` in its archive.

## 2. Exporting chosen items

An engineer needs only three items. They list the workspace items with fabric/343 to find the ids, then call this operation with `mode` `Selective` and those ids in `items`, getting all three definitions in one response.

## 3. Copying content between workspaces

To seed a test workspace, a pipeline exports the source workspace with this operation, then passes the returned `definitionParts` to fabric/827 against the target workspace, which creates or updates the matching items there.
