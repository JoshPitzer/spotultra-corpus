---
plane: Fabric
spotultra_id: "33"
operation_id: DeploymentPipelines_ListDeploymentPipelineOperations
capability: deployment-lifecycle/pipeline-operations/list
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/operations
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 33 — DeploymentPipelines_ListDeploymentPipelineOperations

## 1. Checking overnight deployment results

A pipeline administrator arrives in the morning wanting to know whether the scheduled deployment from test to production ran successfully overnight. Listing the pipeline's recent deploy operations shows the latest entry's status, start and end time, and who or what triggered it, without needing to open a UI.

## 2. Reviewing deployment cadence before a release

Before a release window, a release coordinator wants to confirm how frequently a pipeline has been deployed recently and whether any deployments failed. Listing the recent operations surfaces a chronological record of successes and failures across the pipeline's stages.

## 3. Building an audit log of promotions

A governance team wants a record of every deployment that moved content between a pipeline's stages, including who performed each one and how many items changed. Listing the operations, paging with the continuation token as needed, provides the raw history to compile that audit log.
