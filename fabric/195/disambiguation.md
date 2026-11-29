---
plane: Fabric
spotultra_id: "195"
operation_id: Items_GetDataBuildToolJobDefinition
capability: data-factory/data-build-tool-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 195 — Items_GetDataBuildToolJobDefinition

## Commonly confused with

### Fabric 190 — Items_ListDataBuildToolJobs

Getting the definition retrieves the full dbt content payload for one specific item; listing returns lightweight item metadata for every DataBuildToolJob in a workspace.

Choose Fabric 190 when: you only need the workspace's inventory of DataBuildToolJob items, not their definition content.
Choose this operation when: you need the actual definition parts (files/content) of a single DataBuildToolJob.

### Fabric 191 — Items_CreateDataBuildToolJob

Getting the definition reads the definition content of an item that already exists; creating provisions a new item, optionally with an initial definition.

Choose Fabric 191 when: the DataBuildToolJob doesn't exist yet and you're creating it, optionally with its initial definition.
Choose this operation when: you need to retrieve the definition content of an existing DataBuildToolJob.

### Fabric 192 — Items_DeleteDataBuildToolJob

Getting the definition reads content from an item that continues to exist; deleting removes the item and its definition entirely.

Choose Fabric 192 when: you want the DataBuildToolJob, definition included, permanently removed.
Choose this operation when: you need to read a DataBuildToolJob's definition content, not remove the item.

### Fabric 193 — Items_GetDataBuildToolJob

Getting the definition returns the full dbt content payload; getting the item returns lightweight metadata (name, description, OneLake path).

Choose Fabric 193 when: you only need the item's basic properties, not its definition content.
Choose this operation when: you need the actual definition parts (files/content) of the DataBuildToolJob.

### Fabric 194 — Items_UpdateDataBuildToolJob

Getting the definition reads the item's dbt content payload; updating changes the item's display name or description, not its content.

Choose Fabric 194 when: you need to change the DataBuildToolJob's display name or description, not its content.
Choose this operation when: you need to retrieve the DataBuildToolJob's definition content, not its name or description.

### Fabric 197 — BackgroundJobs_ScheduleDataBuildToolJob

Getting the definition retrieves the DataBuildToolJob's dbt content; scheduling creates a recurring execution plan for the item's job runs, unrelated to reading its content.

Choose Fabric 197 when: you want a DataBuildToolJob to run automatically on a recurring cadence.
Choose this operation when: you need to retrieve the DataBuildToolJob's definition content.

### Fabric 198 — Items_UpdateDataBuildToolJobDefinition

Getting the definition (this operation) reads the item's current dbt content; updating the definition overwrites that content with a new payload.

Choose Fabric 198 when: you need to replace the definition content (files) of the DataBuildToolJob.
Choose this operation when: you need to retrieve the DataBuildToolJob's current definition content, not change it.
