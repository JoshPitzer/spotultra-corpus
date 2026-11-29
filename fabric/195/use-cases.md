---
plane: Fabric
spotultra_id: "195"
operation_id: Items_GetDataBuildToolJobDefinition
capability: data-factory/data-build-tool-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 195 — Items_GetDataBuildToolJobDefinition

## 1. Exporting a dbt job's content for source control

A team practicing CI/CD wants to pull a DataBuildToolJob's current dbt project files into a Git repository. They call this operation with the item's ID to retrieve the definition's parts and their base64-encoded content.

## 2. Reviewing a dbt job's configuration before editing

Before modifying a dbt job, an engineer wants to see exactly what files and settings currently make it up. They call this operation to fetch the full definition and inspect its parts.

## 3. Migrating a dbt job to another workspace

To copy a DataBuildToolJob into a new workspace, an engineer first retrieves its complete definition from the source workspace with this operation, intending to supply that same definition when creating the item in the destination workspace.
