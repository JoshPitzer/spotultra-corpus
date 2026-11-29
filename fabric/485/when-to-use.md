---
plane: Fabric
spotultra_id: "485"
operation_id: Endpoint_UpdateMLModelEndpointVersion
capability: ml/endpoint-versions/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 485 — Endpoint_UpdateMLModelEndpointVersion

## Use this when

- You want to switch a specific version's endpoint from always-on to scale-to-zero to save on idle compute cost.
- You want to switch a specific version's endpoint from scale-to-zero to always-on so it responds immediately without a cold start.
- You're tuning the scaling behavior of one particular version's endpoint without touching how any other version of the model is configured.
- You've already enabled a version's endpoint and now need to adjust how it scales, rather than turn it on or off.
