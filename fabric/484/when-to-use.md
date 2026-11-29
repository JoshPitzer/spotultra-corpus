---
plane: Fabric
spotultra_id: "484"
operation_id: Endpoint_GetMLModelEndpointVersion
capability: ml/endpoint-versions/get
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 484 — Endpoint_GetMLModelEndpointVersion

## Use this when

- You already know which named version of a model you care about and just need its current endpoint status.
- You want to confirm whether a specific version's endpoint is active, still activating, or deactivated before scoring data against it.
- You need to see the input and output signature that a particular version's endpoint expects, so you can format a scoring request correctly.
- A specific version failed to activate and you want to read the failure details to understand why.
- You want to check one version's scaling configuration — always-on versus scale-to-zero — without pulling information about every other version.
