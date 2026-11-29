---
plane: Fabric
spotultra_id: "194"
operation_id: Items_UpdateDataBuildToolJob
capability: data-factory/data-build-tool-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 194 — Items_UpdateDataBuildToolJob

## Use this when

- You want to rename an existing dbt job (DataBuildToolJob) in a Fabric workspace.
- You need to update the description text on a DataBuildToolJob to better reflect what it does.
- You're standardizing naming conventions across dbt jobs and need to change existing display names.
- You want to correct a typo or outdated description on a DataBuildToolJob without touching its dbt content.
- You already know exactly which DataBuildToolJob to update, by its item ID.
