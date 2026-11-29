---
plane: Fabric
spotultra_id: "191"
operation_id: Items_CreateDataBuildToolJob
capability: data-factory/data-build-tool-job/create
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 191 — Items_CreateDataBuildToolJob

## Use this when

- You want to add a brand-new dbt job (DataBuildToolJob) to a Fabric workspace.
- You're setting up a CI/CD data-transformation workflow and need a place in Fabric to hold the dbt project content.
- You want to create a DataBuildToolJob and load its dbt definition content in the same step.
- You need a new DataBuildToolJob created inside a specific folder rather than at the workspace root.
- You want a newly created DataBuildToolJob to carry a particular sensitivity label from the moment it exists.
- You're provisioning workspace items as part of onboarding a new data pipeline and dbt jobs are part of that setup.
