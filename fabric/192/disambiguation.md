---
plane: Fabric
spotultra_id: "192"
operation_id: Items_DeleteDataBuildToolJob
capability: data-factory/data-build-tool-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 192 — Items_DeleteDataBuildToolJob

## Commonly confused with

### Fabric 190 — Items_ListDataBuildToolJobs

Deleting removes one specific item permanently; listing is a read that returns all DataBuildToolJobs in a workspace, changing nothing.

Choose Fabric 190 when: you want to see what DataBuildToolJobs exist, not remove any of them.
Choose this operation when: you already know which DataBuildToolJob to remove and want it gone from the workspace.

### Fabric 191 — Items_CreateDataBuildToolJob

Deleting removes an existing item; creating adds a brand-new one to the workspace.

Choose Fabric 191 when: you want a brand-new DataBuildToolJob added to the workspace.
Choose this operation when: you want an existing DataBuildToolJob removed from the workspace.

### Fabric 193 — Items_GetDataBuildToolJob

Deleting permanently removes the item; getting is a read that fetches an existing item's properties without changing anything.

Choose Fabric 193 when: you want to read a DataBuildToolJob's current properties, not remove it.
Choose this operation when: you want the DataBuildToolJob permanently removed from the workspace.

### Fabric 194 — Items_UpdateDataBuildToolJob

Deleting removes the item entirely; updating changes the display name or description while the item continues to exist.

Choose Fabric 194 when: you want to rename or redescribe a DataBuildToolJob but keep it in the workspace.
Choose this operation when: you want the DataBuildToolJob removed entirely, not just changed.

### Fabric 195 — Items_GetDataBuildToolJobDefinition

Deleting removes the item and its definition entirely; getting the definition reads the definition content of an item that continues to exist.

Choose Fabric 195 when: you need to read a DataBuildToolJob's definition content, not remove the item.
Choose this operation when: you want the DataBuildToolJob, definition included, permanently removed.

### Fabric 197 — BackgroundJobs_ScheduleDataBuildToolJob

Deleting removes the DataBuildToolJob item itself; scheduling creates a recurring execution plan for an item that continues to exist.

Choose Fabric 197 when: you want an existing DataBuildToolJob to keep running on a recurring schedule.
Choose this operation when: you want the DataBuildToolJob removed, ending any future runs of it.

### Fabric 198 — Items_UpdateDataBuildToolJobDefinition

Deleting removes the item and its definition entirely; updating the definition replaces the definition content while the item continues to exist.

Choose Fabric 198 when: you want to replace a DataBuildToolJob's definition content but keep the item.
Choose this operation when: you want the DataBuildToolJob removed entirely, not just its definition changed.
