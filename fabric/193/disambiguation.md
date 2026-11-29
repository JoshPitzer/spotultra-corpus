---
plane: Fabric
spotultra_id: "193"
operation_id: Items_GetDataBuildToolJob
capability: data-factory/data-build-tool-job/get
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 193 — Items_GetDataBuildToolJob

## Commonly confused with

### Fabric 190 — Items_ListDataBuildToolJobs

Getting returns one already-identified item's properties; listing returns every DataBuildToolJob in the workspace.

Choose Fabric 190 when: you don't yet know which item you need, or want to see them all at once.
Choose this operation when: you already have a DataBuildToolJob's ID and want its current properties.

### Fabric 191 — Items_CreateDataBuildToolJob

Getting reads an existing item; creating provisions a brand-new DataBuildToolJob and returns it.

Choose Fabric 191 when: the DataBuildToolJob doesn't exist yet and needs to be created.
Choose this operation when: you already have a DataBuildToolJob's ID and want its current properties.

### Fabric 192 — Items_DeleteDataBuildToolJob

Getting reads an item's properties without changing anything; deleting permanently removes the item.

Choose Fabric 192 when: you want the DataBuildToolJob permanently removed from the workspace.
Choose this operation when: you want to read a DataBuildToolJob's current properties, not remove it.

### Fabric 194 — Items_UpdateDataBuildToolJob

Getting reads the current properties; updating writes a new display name or description.

Choose Fabric 194 when: you need to change a DataBuildToolJob's display name or description.
Choose this operation when: you only need to read a DataBuildToolJob's current properties, not change them.

### Fabric 195 — Items_GetDataBuildToolJobDefinition

Getting the item returns its lightweight metadata (name, description, OneLake path); getting the definition returns the full dbt content payload.

Choose Fabric 195 when: you need the actual definition parts (files/content) of the DataBuildToolJob.
Choose this operation when: you only need the item's basic properties, not its definition content.

### Fabric 197 — BackgroundJobs_ScheduleDataBuildToolJob

Getting reads the DataBuildToolJob item's properties; scheduling creates a recurring execution plan for the item's job runs.

Choose Fabric 197 when: you want a DataBuildToolJob to run automatically on a recurring cadence.
Choose this operation when: you only need to read the DataBuildToolJob's current properties.

### Fabric 198 — Items_UpdateDataBuildToolJobDefinition

Getting the item returns its metadata, not its content; updating the definition overwrites the item's full dbt content payload.

Choose Fabric 198 when: you need to replace the definition content (files) of the DataBuildToolJob.
Choose this operation when: you only need to read the item's basic properties.
