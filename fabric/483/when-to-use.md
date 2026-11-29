---
plane: Fabric
spotultra_id: "483"
operation_id: Endpoint_DeactivateAllMLModelEndpointVersions
capability: ml/endpoint-versions/deactivate-all
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/deactivateAll
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 483 — Endpoint_DeactivateAllMLModelEndpointVersions

## Use this when

- You want to shut down every active version of a model's endpoint in one action instead of turning them off one at a time.
- You're decommissioning a model entirely and need to make sure no version of it can still serve predictions.
- You need to stop all compute costs associated with a model's serving endpoints across all of its versions at once.
- You're responding to an incident with a model and want to immediately halt every version's ability to serve requests, without first checking which versions are currently active.
- You're clearing out a model's endpoint state before reconfiguring it from scratch.
