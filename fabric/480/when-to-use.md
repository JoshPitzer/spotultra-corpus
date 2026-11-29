---
plane: Fabric
spotultra_id: "480"
operation_id: Endpoint_GetMLModelEndpoint
capability: ml/model-endpoint/get
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 480 — Endpoint_GetMLModelEndpoint

## Use this when

- You need to know which model version an ML Model's default endpoint is currently serving.
- You want to check whether an ML Model's endpoint is Active, still Activating, Deactivating, Deactivated, or Failed before sending scoring requests to it.
- You need the input and output signature (expected field names, types, and required-ness) that the default endpoint version accepts and returns.
- You want to see whether the endpoint is scaled `AlwaysOn` or configured to `AllowScaleToZero`.
- You're troubleshooting a failed scoring request and need to check `failureDetails` on the default version to see why activation failed.
- You want to confirm whether a default version has been configured at all for the model's endpoint, or if none is set.
