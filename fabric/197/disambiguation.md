---
plane: Fabric
spotultra_id: "197"
operation_id: BackgroundJobs_ScheduleDataBuildToolJob
capability: data-factory/data-build-tool-job/create-schedule
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 197 — BackgroundJobs_ScheduleDataBuildToolJob

## Commonly confused with

### Fabric 190 — Items_ListDataBuildToolJobs

Scheduling creates a recurring execution plan for one item's job runs; listing enumerates the DataBuildToolJob items themselves.

Choose Fabric 190 when: you want to see which DataBuildToolJob items exist, not schedule any runs.
Choose this operation when: you want a DataBuildToolJob to run automatically on a recurring cadence.

### Fabric 191 — Items_CreateDataBuildToolJob

Scheduling creates a recurring execution plan for an item that already exists; creating establishes the DataBuildToolJob item itself.

Choose Fabric 191 when: the DataBuildToolJob doesn't exist yet and needs to be created first.
Choose this operation when: you already have a DataBuildToolJob and want it to run automatically on a recurring cadence.

### Fabric 192 — Items_DeleteDataBuildToolJob

Scheduling creates a recurring execution plan for an item that continues to exist; deleting removes the DataBuildToolJob item itself.

Choose Fabric 192 when: you want the DataBuildToolJob removed, ending any future runs of it.
Choose this operation when: you want an existing DataBuildToolJob to keep running on a recurring schedule.

### Fabric 193 — Items_GetDataBuildToolJob

Scheduling creates a recurring execution plan for the item's job runs; getting reads the DataBuildToolJob item's properties.

Choose Fabric 193 when: you only need to read the DataBuildToolJob's current properties.
Choose this operation when: you want a DataBuildToolJob to run automatically on a recurring cadence.

### Fabric 194 — Items_UpdateDataBuildToolJob

Scheduling creates a recurring execution plan for the item's job runs, leaving the item's properties untouched; updating changes the DataBuildToolJob item's own display name or description.

Choose Fabric 194 when: you need to change the DataBuildToolJob's display name or description.
Choose this operation when: you want a DataBuildToolJob to run automatically on a recurring cadence.

### Fabric 195 — Items_GetDataBuildToolJobDefinition

Scheduling creates a recurring execution plan for the item's job runs; getting the definition retrieves the DataBuildToolJob's dbt content, unrelated to scheduling runs.

Choose Fabric 195 when: you need to retrieve the DataBuildToolJob's definition content.
Choose this operation when: you want a DataBuildToolJob to run automatically on a recurring cadence.

### Fabric 198 — Items_UpdateDataBuildToolJobDefinition

Scheduling creates a recurring execution plan for the item's job runs; updating the definition replaces the item's dbt content payload, unrelated to scheduling runs.

Choose Fabric 198 when: you need to replace the definition content (files) of the DataBuildToolJob.
Choose this operation when: you want a DataBuildToolJob to run automatically on a recurring cadence.
