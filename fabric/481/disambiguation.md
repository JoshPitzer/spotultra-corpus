---
plane: Fabric
spotultra_id: "481"
operation_id: Endpoint_UpdateMLModelEndpoint
capability: ml/model-endpoint/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 481 — Endpoint_UpdateMLModelEndpoint

## Commonly confused with

### Fabric 480 — Endpoint_GetMLModelEndpoint

This sibling reads the endpoint's current default version and status rather than changing it.

Choose Fabric 480 when: the goal is only to see which version is currently the default and its serving status.
Choose this operation when: the goal is to change which version is assigned as the default, or how that assignment behaves.

### Fabric 479 — Endpoint_ScoreMLModelEndpoint

This sibling sends input data to the default endpoint version to get predictions back, rather than changing the endpoint's configuration.

Choose Fabric 479 when: the goal is to run inference against whichever version is currently the default.
Choose this operation when: the goal is to change which version acts as the default, not to score data with it.
