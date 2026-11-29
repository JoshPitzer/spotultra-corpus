---
plane: Fabric
spotultra_id: "226"
operation_id: Items_UpdateDataflowDefinition
capability: dataflows/dataflow-definition/update
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 226 — Items_UpdateDataflowDefinition

## 1. Deploying an approved query change to a production Dataflow

A data engineering team has revised a Dataflow's transformation logic in a development environment and, after review, needs to push that change to production. Overriding the production Dataflow's definition with the new query metadata and mashup document applies the approved change directly.

## 2. Restoring a Dataflow from a saved definition

After an unwanted edit breaks a Dataflow, an administrator wants to roll it back to a known-good version that was previously exported. Updating the Dataflow's definition with the saved parts restores the Dataflow to that earlier state.

## 3. Deploying a Dataflow definition from a CI/CD pipeline

A team manages Dataflow definitions in source control and promotes them through environments as part of an automated pipeline. Calling this operation with the pipeline-built definition, and setting `updateMetadata` so the `.platform` file's display name is applied, deploys the definition into the target workspace's Dataflow item.
