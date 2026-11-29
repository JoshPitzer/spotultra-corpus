---
plane: Fabric
spotultra_id: "827"
operation_id: Items_BulkImportItemDefinitions
capability: fabric-items/bulk/import-definitions
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkImportDefinitions
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 827 — Items_BulkImportItemDefinitions

## Commonly confused with

### Fabric 346 — Items_Bulk_Import_Item_Definitions_(beta)

fabric/346 is the earlier beta of this same import, called with `beta=true`. Microsoft no longer publishes it, but it remains in the corpus; this operation is its released successor, needing `beta=true` only for deployment plan support.

Choose Fabric 346 when: you are maintaining an integration that still calls the beta import contract.

### Fabric 826 — Items_BulkExportItemDefinitions

fabric/826 exports definitions from a workspace; this operation writes definitions into one.

Choose Fabric 826 when: you need to read definitions out of a workspace.

### Fabric 383 — Items_UpdateItemDefinition

fabric/383 replaces the definition of one existing item; this operation creates or updates many items in a single call.

Choose Fabric 383 when: you are changing the definition of a single item that already exists.

### Fabric 344 — Items_CreateItem

fabric/344 creates one item, optionally with a definition; this operation creates or updates many items at once from definition parts.

Choose Fabric 344 when: you need to create a single new item.

### Fabric 32 — DeploymentPipelines_DeployStageContent

fabric/32 deploys content between stages of a deployment pipeline; this operation imports definitions you supply into one workspace.

Choose Fabric 32 when: your workspaces are stages of a deployment pipeline and you want to deploy between them.
