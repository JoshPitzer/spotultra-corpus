---
plane: Fabric
spotultra_id: "198"
operation_id: Items_UpdateDataBuildToolJobDefinition
capability: data-factory/data-build-tool-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 198 — Items_UpdateDataBuildToolJobDefinition

## 1. Deploying an updated dbt project

A CI/CD pipeline has a new version of a dbt project ready to ship. It calls this operation with the item's ID and the new definition parts to overwrite the DataBuildToolJob's existing content in the target workspace.

## 2. Syncing a Fabric dbt job with source control

After merging changes to a dbt project's Git repository, a release process pushes the updated files into the corresponding DataBuildToolJob in Fabric using this operation, keeping the Fabric item in step with source control.

## 3. Refreshing item metadata alongside new content

A team wants a DataBuildToolJob's metadata to pick up changes recorded in its `.platform` file at the same time its content is refreshed. They call this operation with `updateMetadata` set to true and the new definition, so both the content and the metadata update together.
