---
plane: Fabric
spotultra_id: "194"
operation_id: Items_UpdateDataBuildToolJob
capability: data-factory/data-build-tool-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 194 — Items_UpdateDataBuildToolJob

## Commonly confused with

### Fabric 190 — Items_ListDataBuildToolJobs

Updating changes one item's display name or description; listing is a read across all items of this type, changing nothing.

Choose Fabric 190 when: you want to enumerate the DataBuildToolJobs in a workspace, not change any of them.
Choose this operation when: you need to change the display name or description of a specific DataBuildToolJob.

### Fabric 191 — Items_CreateDataBuildToolJob

Updating changes an existing item; creating establishes a brand-new one.

Choose Fabric 191 when: the DataBuildToolJob doesn't exist yet and needs to be created.
Choose this operation when: you need to rename or redescribe an existing DataBuildToolJob.

### Fabric 192 — Items_DeleteDataBuildToolJob

Updating changes the display name or description while the item continues to exist; deleting removes the item entirely.

Choose Fabric 192 when: you want the DataBuildToolJob removed entirely, not just changed.
Choose this operation when: you want to rename or redescribe a DataBuildToolJob but keep it in the workspace.

### Fabric 193 — Items_GetDataBuildToolJob

Updating writes a new display name or description; getting reads the current properties without changing them.

Choose Fabric 193 when: you only need to read a DataBuildToolJob's current properties, not change them.
Choose this operation when: you need to change a DataBuildToolJob's display name or description.

### Fabric 195 — Items_GetDataBuildToolJobDefinition

Updating changes the item's display name or description; getting the definition reads the item's dbt content payload, not its metadata.

Choose Fabric 195 when: you need to retrieve the DataBuildToolJob's definition content, not its name or description.
Choose this operation when: you need to change the DataBuildToolJob's display name or description.

### Fabric 197 — BackgroundJobs_ScheduleDataBuildToolJob

Updating changes the DataBuildToolJob item's own properties; scheduling creates a recurring execution plan for the item's job runs, leaving the item's properties untouched.

Choose Fabric 197 when: you want a DataBuildToolJob to run automatically on a recurring cadence.
Choose this operation when: you need to change the DataBuildToolJob's display name or description.

### Fabric 198 — Items_UpdateDataBuildToolJobDefinition

Updating (this operation) changes the item's display name or description; updating the definition replaces the item's dbt content payload instead.

Choose Fabric 198 when: you need to replace the definition content (files) of the DataBuildToolJob.
Choose this operation when: you need to change the DataBuildToolJob's display name or description, not its content.
