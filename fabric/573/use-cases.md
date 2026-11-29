---
plane: Fabric
spotultra_id: "573"
operation_id: Items_UpdateReportDefinition
capability: reports/reports/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/reports/{reportId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 573 — Items_UpdateReportDefinition

## 1. Deploying an updated report design from a pipeline

A CI/CD pipeline has a newer version of a report's definition ready to push live, replacing the version currently in the workspace. Calling this operation with the new definition's parts overwrites the report's content in place.

## 2. Restoring a report from a saved definition

A report was accidentally broken by a manual edit, and a previously saved definition needs to be restored. Supplying that saved definition to this operation overwrites the broken content with the known-good version.

## 3. Syncing report metadata from a .platform file during a content update

While pushing new content to a report, a deployment process also wants the item's metadata refreshed from the accompanying `.platform` file in the same call. Setting `updateMetadata` to true alongside the new definition applies both changes together.
