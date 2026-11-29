---
plane: Fabric
spotultra_id: "481"
operation_id: Endpoint_UpdateMLModelEndpoint
capability: ml/model-endpoint/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 481 — Endpoint_UpdateMLModelEndpoint

## Use this when

- You've trained a new model version and want it to become the one served by default when scoring requests come in without a version specified.
- You need to roll back the default endpoint to a previously known-good model version after a bad deployment.
- You want to explicitly pin the default version assignment (`StaticallyConfigured`) rather than leave it unset.
- You want to clear the default version assignment so the endpoint has `NotConfigured` behavior.
- You're promoting a model version from a staging/testing state to being the production-facing default for scoring.
