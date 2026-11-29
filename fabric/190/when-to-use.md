---
plane: Fabric
spotultra_id: "190"
operation_id: Items_ListDataBuildToolJobs
capability: data-factory/data-build-tool-job/list
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 190 — Items_ListDataBuildToolJobs

## Use this when

- You want to see every dbt job (DataBuildToolJob) that exists in a specific Fabric workspace.
- You need an inventory of DataBuildToolJob items before deciding which one to inspect, update, or run.
- You want to check whether a particular folder in a workspace contains any DataBuildToolJob items.
- You're building a report or dashboard of dbt job assets across a workspace and need the full set with paging.
- You want to confirm a DataBuildToolJob was successfully created by seeing it appear in the workspace's list.
- You need each job's OneLake root path or display name without already knowing its item ID.
