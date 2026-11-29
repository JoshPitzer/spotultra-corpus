---
plane: Fabric
spotultra_id: "195"
operation_id: Items_GetDataBuildToolJobDefinition
capability: data-factory/data-build-tool-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 195 — Items_GetDataBuildToolJobDefinition

## Use this when

- You need the actual dbt project files (definition content) behind a specific DataBuildToolJob, not just its name and description.
- You're exporting a dbt job's content for backup or migration to another workspace.
- You want to inspect a dbt job's configuration files before making changes to them.
- You're building a CI/CD pipeline that pulls a dbt job's definition into source control.
- You need the definition in a particular format and are prepared to specify it.
