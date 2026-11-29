---
plane: Fabric
spotultra_id: "198"
operation_id: Items_UpdateDataBuildToolJobDefinition
capability: data-factory/data-build-tool-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 198 — Items_UpdateDataBuildToolJobDefinition

## Use this when

- You've changed your dbt project's files and want to push the new content to an existing DataBuildToolJob in Fabric.
- You're deploying a new version of a dbt job's content as part of a CI/CD pipeline.
- You want to replace the entire set of files behind a DataBuildToolJob with a fresh definition.
- You want the item's metadata refreshed from its `.platform` file at the same time you push new content.
- You're syncing a dbt job in Fabric with the latest state of its source-controlled project.
