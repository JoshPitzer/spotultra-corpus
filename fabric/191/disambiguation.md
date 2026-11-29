---
plane: Fabric
spotultra_id: "191"
operation_id: Items_CreateDataBuildToolJob
capability: data-factory/data-build-tool-job/create
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 191 — Items_CreateDataBuildToolJob

## Commonly confused with

### Fabric 190 — Items_ListDataBuildToolJobs

Creating provisions a brand-new DataBuildToolJob; listing is a read that returns the DataBuildToolJobs already in a workspace.

Choose Fabric 190 when: you want to see the DataBuildToolJobs that already exist in a workspace.
Choose this operation when: you need to add a new DataBuildToolJob to a workspace, optionally with a definition.

### Fabric 192 — Items_DeleteDataBuildToolJob

Creating adds a new item to the workspace; deleting removes an existing item permanently.

Choose Fabric 192 when: you want an existing DataBuildToolJob removed from the workspace.
Choose this operation when: you want a brand-new DataBuildToolJob added to the workspace.

### Fabric 193 — Items_GetDataBuildToolJob

Creating provisions a new item and returns it; getting is a read that fetches the properties of a DataBuildToolJob that already exists.

Choose Fabric 193 when: you already have a DataBuildToolJob's ID and want its current properties.
Choose this operation when: the DataBuildToolJob doesn't exist yet and you need it created.

### Fabric 194 — Items_UpdateDataBuildToolJob

Creating establishes a new item; updating changes the display name or description of one that already exists.

Choose Fabric 194 when: you need to rename or redescribe an existing DataBuildToolJob.
Choose this operation when: the DataBuildToolJob doesn't exist yet and needs to be created.

### Fabric 195 — Items_GetDataBuildToolJobDefinition

Creating can set a DataBuildToolJob's initial definition; getting the definition reads the current definition content of an item that already exists.

Choose Fabric 195 when: you need to retrieve the definition content of an existing DataBuildToolJob.
Choose this operation when: the DataBuildToolJob doesn't exist yet and you're creating it, optionally with its initial definition.

### Fabric 197 — BackgroundJobs_ScheduleDataBuildToolJob

Creating establishes the DataBuildToolJob item itself; scheduling creates a recurring execution plan for an item that already exists.

Choose Fabric 197 when: you already have a DataBuildToolJob and want it to run automatically on a recurring cadence.
Choose this operation when: the DataBuildToolJob doesn't exist yet and needs to be created first.

### Fabric 198 — Items_UpdateDataBuildToolJobDefinition

Creating provisions the item, optionally with an initial definition; updating the definition overwrites the definition content of a DataBuildToolJob that already exists.

Choose Fabric 198 when: you need to replace the definition content of an existing DataBuildToolJob.
Choose this operation when: the DataBuildToolJob doesn't exist yet and needs to be created.
