---
plane: Fabric
spotultra_id: "190"
operation_id: Items_ListDataBuildToolJobs
capability: data-factory/data-build-tool-job/list
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 190 — Items_ListDataBuildToolJobs

## Commonly confused with

### Fabric 191 — Items_CreateDataBuildToolJob

Listing returns the existing DataBuildToolJobs in a workspace; creating provisions a brand-new one.

Choose Fabric 191 when: you need to add a new DataBuildToolJob to a workspace, optionally with a definition.
Choose this operation when: you want to see the DataBuildToolJobs that already exist in a workspace.

### Fabric 192 — Items_DeleteDataBuildToolJob

Listing is a read across all items of this type; deleting is a write that removes one specific item permanently.

Choose Fabric 192 when: you already know which DataBuildToolJob to remove and want it gone from the workspace.
Choose this operation when: you want to see what DataBuildToolJobs exist, not remove any of them.

### Fabric 193 — Items_GetDataBuildToolJob

Listing returns every DataBuildToolJob in the workspace; getting returns the properties of one already-identified item.

Choose Fabric 193 when: you already have a DataBuildToolJob's ID and want its current properties.
Choose this operation when: you don't yet know which item you need, or want to see them all at once.

### Fabric 194 — Items_UpdateDataBuildToolJob

Listing is read-only across all items; updating is a write that changes one item's display name or description.

Choose Fabric 194 when: you need to change the display name or description of a specific DataBuildToolJob.
Choose this operation when: you want to enumerate the DataBuildToolJobs in a workspace, not change any of them.

### Fabric 195 — Items_GetDataBuildToolJobDefinition

Listing returns lightweight item metadata for every DataBuildToolJob; getting the definition returns the full CI/CD payload for one specific item.

Choose Fabric 195 when: you need the actual definition parts (files/content) of a single DataBuildToolJob.
Choose this operation when: you only need the workspace's inventory of DataBuildToolJob items, not their definition content.

### Fabric 197 — BackgroundJobs_ScheduleDataBuildToolJob

Listing enumerates the DataBuildToolJob items themselves; scheduling creates a recurring execution plan for one item's job runs.

Choose Fabric 197 when: you want a DataBuildToolJob to run automatically on a recurring cadence.
Choose this operation when: you want to see which DataBuildToolJob items exist, not schedule any runs.

### Fabric 198 — Items_UpdateDataBuildToolJobDefinition

Listing returns item metadata for all DataBuildToolJobs in a workspace; updating the definition overwrites the full CI/CD payload of one specific item.

Choose Fabric 198 when: you need to replace the definition content (files) of a specific DataBuildToolJob.
Choose this operation when: you want to see the DataBuildToolJobs that exist in a workspace, not change any item's definition.
