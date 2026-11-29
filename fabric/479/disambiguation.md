---
plane: Fabric
spotultra_id: "479"
operation_id: Endpoint_ScoreMLModelEndpoint
capability: ml/model-endpoint/score
method: POST
path: /v1/workspaces/{workspaceId}/mlModels/{modelId}/endpoint/score
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 479 — Endpoint_ScoreMLModelEndpoint

## Commonly confused with

### Fabric 480 — Endpoint_GetMLModelEndpoint

This sibling reads the endpoint's current configuration and status rather than sending data for scoring.

Choose Fabric 480 when: the goal is to inspect the default endpoint's current version, status, or input/output signature.
Choose this operation when: the goal is to submit input data and get predictions back from the default endpoint.

### Fabric 481 — Endpoint_UpdateMLModelEndpoint

This sibling changes which version is assigned as the endpoint's default rather than performing inference.

Choose Fabric 481 when: the goal is to assign a different model version as the default, or change how that assignment behaves.
Choose this operation when: the goal is to run inference against whichever version is already the default, not to change it.
