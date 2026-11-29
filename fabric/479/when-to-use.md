---
plane: Fabric
spotultra_id: "479"
operation_id: Endpoint_ScoreMLModelEndpoint
capability: ml/model-endpoint/score
method: POST
path: /v1/workspaces/{workspaceId}/mlModels/{modelId}/endpoint/score
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 479 — Endpoint_ScoreMLModelEndpoint

## Use this when

- You have a batch of records and want predictions from a Fabric ML Model's current default version.
- You're building an application that needs real-time or near-real-time inference results from a deployed model.
- You want to test a newly promoted default model version by sending it sample input and checking the predictions it returns.
- You need to run inference without specifying a particular model version, relying on whichever version the endpoint currently treats as default.
- You're integrating a downstream workflow that consumes model predictions produced from data formatted as a Pandas-style dataframe.
