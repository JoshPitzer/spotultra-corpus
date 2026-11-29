---
plane: Fabric
spotultra_id: "481"
operation_id: Endpoint_UpdateMLModelEndpoint
capability: ml/model-endpoint/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint
host: api.fabric.microsoft.com
is_write: true
document: search-terms
---

# Fabric 481 — Endpoint_UpdateMLModelEndpoint

## Search terms

1. set the default version for a model endpoint
2. promote a model version to the default endpoint
3. roll back a model's default serving version
4. change which version serves scoring requests by default
5. assign a new default model version to an endpoint
6. update model endpoint default version assignment behavior
7. clear the default version on an ML model endpoint
8. pin a specific model version as the default
9. reconfigure which version answers default scoring calls
10. switch the production model version at the endpoint
