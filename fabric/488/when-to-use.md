---
plane: Fabric
spotultra_id: "488"
operation_id: Endpoint_ScoreMLModelEndpointVersion
capability: ml/endpoint-versions/score
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/score
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 488 — Endpoint_ScoreMLModelEndpointVersion

## Use this when

- You have a batch of input data and want predictions back from one specific version of a model.
- You need to run inference against a particular version of a model rather than whatever version is currently the model's default.
- You're testing a newly activated version's predictions against known input before relying on it more broadly.
- You need to compare the predictions from two different versions of the same model on the same input data.
- You're integrating an application with a specific model version's endpoint and need to send it data and read back the results.
