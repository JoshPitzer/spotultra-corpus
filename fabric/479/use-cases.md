---
plane: Fabric
spotultra_id: "479"
operation_id: Endpoint_ScoreMLModelEndpoint
capability: ml/model-endpoint/score
method: POST
path: /v1/workspaces/{workspaceId}/mlModels/{modelId}/endpoint/score
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 479 — Endpoint_ScoreMLModelEndpoint

## 1. Getting predictions for a batch of records

An application has a set of new records and needs the deployed model's predictions for each one. Sending the records as input to the default endpoint's score operation returns the model's output values in the same order as the submitted rows.

## 2. Smoke-testing a newly promoted model version

After promoting a new version to be the endpoint's default, a data scientist wants to confirm it behaves sensibly on a few known inputs before trusting it in production. Scoring a handful of sample rows and inspecting the returned predictions provides that quick check.

## 3. Powering a downstream inference workflow

A pipeline step needs live predictions from a Fabric ML Model to feed into a report or another process. Calling the score operation with the pipeline's current batch of input data returns the predictions the next step consumes.
