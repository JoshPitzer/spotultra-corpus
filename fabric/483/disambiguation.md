---
plane: Fabric
spotultra_id: "483"
operation_id: Endpoint_DeactivateAllMLModelEndpointVersions
capability: ml/endpoint-versions/deactivate-all
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/deactivateAll
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 483 — Endpoint_DeactivateAllMLModelEndpointVersions

## Commonly confused with

### Fabric 482 — Endpoint_ListMLModelEndpointVersions

This sibling only reads the versions and their statuses; it makes no change.

Choose Fabric 482 when: you want to see which versions are active before deciding whether to deactivate anything.
Choose this operation when: you're ready to turn off every version's endpoint for the model.

### Fabric 484 — Endpoint_GetMLModelEndpointVersion

This sibling reads one specific version's detail rather than changing any version's state.

Choose Fabric 484 when: you need to check a single named version's status.
Choose this operation when: you want to deactivate all versions' endpoints together.

### Fabric 485 — Endpoint_UpdateMLModelEndpointVersion

This sibling changes one version's scaling configuration; it doesn't alter activation state and only targets one named version.

Choose Fabric 485 when: you need to change how a specific version's endpoint scales.
Choose this operation when: you want to deactivate every version's endpoint, not adjust configuration.

### Fabric 486 — Endpoint_ActivateMLModelEndpointVersion

This sibling turns one specific version's endpoint on — the inverse of deactivating, and scoped to a single version rather than all of them.

Choose Fabric 486 when: you need to bring one particular version's endpoint online.
Choose this operation when: you want to turn off every version's endpoint for the model at once.

### Fabric 487 — Endpoint_DeactivateMLModelEndpointVersion

This sibling deactivates only one named version's endpoint, a narrower action than this operation's deactivate-all.

Choose Fabric 487 when: you want to turn off just one specific version's endpoint and leave the others untouched.
Choose this operation when: you want every version's endpoint deactivated in a single call.

### Fabric 488 — Endpoint_ScoreMLModelEndpointVersion

This sibling sends data to one active version for a prediction; it doesn't change any version's activation state.

Choose Fabric 488 when: you have data to score against a specific active version.
Choose this operation when: you want to shut down all of the model's version endpoints.
