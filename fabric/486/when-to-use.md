---
plane: Fabric
spotultra_id: "486"
operation_id: Endpoint_ActivateMLModelEndpointVersion
capability: ml/endpoint-versions/activate
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 486 — Endpoint_ActivateMLModelEndpointVersion

## Use this when

- You need to bring a specific version of a model's endpoint online so it can start serving predictions.
- You've just registered a new version of a model and need its endpoint turned on before anything can score against it.
- A version's endpoint was previously deactivated and you now need it back online.
- You need to activate exactly one version of a model without affecting the endpoint state of any of its other versions.
- You're preparing a version's endpoint ahead of sending it scoring requests.
