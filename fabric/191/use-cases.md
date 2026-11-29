---
plane: Fabric
spotultra_id: "191"
operation_id: Items_CreateDataBuildToolJob
capability: data-factory/data-build-tool-job/create
method: POST
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 191 — Items_CreateDataBuildToolJob

## 1. Standing up a new dbt job for a project

A data engineer is onboarding a dbt project into Fabric and needs a DataBuildToolJob item to hold it. They call this operation with a display name and description to create the empty item, ready for the dbt content to be added.

## 2. Creating a dbt job with its definition already loaded

A team has an existing dbt project they want migrated into Fabric in one step. They call this operation supplying the `definition` object with the project's files as base64-encoded parts, so the DataBuildToolJob is created with its content already in place rather than empty.

## 3. Creating a dbt job inside an organized folder structure

A workspace owner keeps items sorted into folders by team. When adding a new dbt job for the analytics team, they pass that team's `folderId` so the new DataBuildToolJob lands directly in the right folder instead of the workspace root.
