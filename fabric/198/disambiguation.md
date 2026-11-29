---
plane: Fabric
spotultra_id: "198"
operation_id: Items_UpdateDataBuildToolJobDefinition
capability: data-factory/data-build-tool-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 198 — Items_UpdateDataBuildToolJobDefinition

## Commonly confused with

### Fabric 190 — Items_ListDataBuildToolJobs

Updating the definition overwrites the full CI/CD payload of one specific item; listing returns item metadata for all DataBuildToolJobs in a workspace.

Choose Fabric 190 when: you want to see the DataBuildToolJobs that exist in a workspace, not change any item's definition.
Choose this operation when: you need to replace the definition content (files) of a specific DataBuildToolJob.

### Fabric 191 — Items_CreateDataBuildToolJob

Updating the definition replaces the definition content of an item that already exists; creating provisions the item, optionally with an initial definition.

Choose Fabric 191 when: the DataBuildToolJob doesn't exist yet and needs to be created.
Choose this operation when: you need to replace the definition content of an existing DataBuildToolJob.

### Fabric 192 — Items_DeleteDataBuildToolJob

Updating the definition replaces content while the item continues to exist; deleting removes the item and its definition entirely.

Choose Fabric 192 when: you want the DataBuildToolJob removed entirely, not just its definition changed.
Choose this operation when: you want to replace a DataBuildToolJob's definition content but keep the item.

### Fabric 193 — Items_GetDataBuildToolJob

Updating the definition overwrites the item's full dbt content payload; getting the item returns lightweight metadata only.

Choose Fabric 193 when: you only need to read the item's basic properties.
Choose this operation when: you need to replace the definition content (files) of the DataBuildToolJob.

### Fabric 194 — Items_UpdateDataBuildToolJob

Updating the definition replaces the item's dbt content payload; updating (194) changes the item's display name or description, not its content.

Choose Fabric 194 when: you need to change the DataBuildToolJob's display name or description, not its content.
Choose this operation when: you need to replace the definition content (files) of the DataBuildToolJob.

### Fabric 195 — Items_GetDataBuildToolJobDefinition

Updating the definition (this operation) overwrites the item's current dbt content with a new payload; getting the definition reads the item's current content.

Choose Fabric 195 when: you need to retrieve the DataBuildToolJob's current definition content, not change it.
Choose this operation when: you need to replace the definition content (files) of the DataBuildToolJob.

### Fabric 197 — BackgroundJobs_ScheduleDataBuildToolJob

Updating the definition replaces the item's dbt content payload; scheduling creates a recurring execution plan for the item's job runs, unrelated to its content.

Choose Fabric 197 when: you want a DataBuildToolJob to run automatically on a recurring cadence.
Choose this operation when: you need to replace the definition content (files) of the DataBuildToolJob.
