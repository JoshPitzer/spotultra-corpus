---
plane: Fabric
spotultra_id: "488"
operation_id: Endpoint_ScoreMLModelEndpointVersion
capability: ml/endpoint-versions/score
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/score
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 488 — Endpoint_ScoreMLModelEndpointVersion

## 1. Getting predictions from a specific model version

An application has a batch of new records and needs the model's predicted outcome for each one, using a particular version of the model chosen for this workload. Scoring that version's endpoint with the records as input returns the corresponding predictions directly in the response.

## 2. Validating a newly activated version before wider rollout

A team has just activated a new version of a model and wants to confirm it produces sensible predictions before routing real traffic to it. Scoring the new version with a small set of known inputs and comparing the returned predictions against expected values verifies it's behaving correctly.

## 3. Comparing predictions across two versions of the same model

A team wants to see how a newer version of a model differs from an older one on identical input, to decide whether to promote the new version. Scoring the same input data against each version's endpoint separately produces two sets of predictions that can be compared directly.
