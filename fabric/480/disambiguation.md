---
plane: Fabric
spotultra_id: "480"
operation_id: Endpoint_GetMLModelEndpoint
capability: ml/model-endpoint/get
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 480 — Endpoint_GetMLModelEndpoint

## Commonly confused with

### Fabric 481 — Endpoint_UpdateMLModelEndpoint

This sibling changes which version is assigned as the endpoint's default (and how it's assigned) rather than reading the current configuration.

Choose Fabric 481 when: the goal is to assign a different model version as the default, or change the default-version assignment behavior.
Choose this operation when: the goal is only to read the endpoint's current default version and status, without changing anything.

### Fabric 479 — Endpoint_ScoreMLModelEndpoint

This sibling sends input data to the default endpoint version to get predictions back, rather than reading the endpoint's configuration.

Choose Fabric 479 when: the goal is to run inference against the model's default endpoint and receive predictions.
Choose this operation when: the goal is to inspect the endpoint's current configuration and status, not to score data with it.
