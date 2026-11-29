---
plane: Fabric
spotultra_id: "487"
operation_id: Endpoint_DeactivateMLModelEndpointVersion
capability: ml/endpoint-versions/deactivate
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 487 — Endpoint_DeactivateMLModelEndpointVersion

## Use this when

- You want to turn off one specific version's endpoint without affecting any other version of the same model.
- A particular version of a model is no longer needed for scoring and you want to stop the compute cost of keeping its endpoint up.
- You're retiring one older version of a model while keeping newer versions' endpoints active.
- You need to take a single version's endpoint offline temporarily, for example while investigating a problem with that version specifically.
- You're cleaning up an endpoint version by version rather than shutting down the whole model's endpoints at once.
