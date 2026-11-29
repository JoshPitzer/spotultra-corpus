---
plane: PowerBI
spotultra_id: "259"
operation_id: Pipelines_GetPipelineOperations
capability: deployment-lifecycle/pipeline-operations/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/operations
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 259 — Pipelines_GetPipelineOperations

## 1. Checking overnight deployment results

A pipeline owner arrives in the morning wanting to know whether the scheduled deployment from test to production ran successfully overnight. Listing the pipeline's recent deploy operations shows the latest entry's status, start and end time, and who or what triggered it.

## 2. Reviewing deployment cadence before a release

Before a release window, a coordinator wants to confirm how frequently a pipeline has been deployed recently and whether any deployments failed. Listing the recent operations surfaces a chronological record of successes and failures across the pipeline's stages.

## 3. Building an audit log of promotions

A governance team wants a record of every deployment that moved content between a pipeline's stages, including who performed each one and how many artifacts changed. Listing the operations provides the raw history to compile that audit log.
