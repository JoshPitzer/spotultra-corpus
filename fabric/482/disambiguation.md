---
plane: Fabric
spotultra_id: "482"
operation_id: Endpoint_ListMLModelEndpointVersions
capability: ml/endpoint-versions/list
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 482 — Endpoint_ListMLModelEndpointVersions

## Commonly confused with

### Fabric 483 — Endpoint_DeactivateAllMLModelEndpointVersions

This sibling deactivates every endpoint version for the model rather than reading their status.

Choose Fabric 483 when: you want to shut down all of a model's endpoint versions in one call.
Choose this operation when: you only want to see the current status and configuration of the versions, without changing anything.

### Fabric 484 — Endpoint_GetMLModelEndpointVersion

This sibling retrieves the detail for one specific named version rather than the entire set.

Choose Fabric 484 when: you already know the version name and only need that one version's detail.
Choose this operation when: you don't know which versions exist, or you need all of them at once.

### Fabric 485 — Endpoint_UpdateMLModelEndpointVersion

This sibling changes one version's scaling configuration rather than reading anything.

Choose Fabric 485 when: you need to change how a specific version's endpoint scales.
Choose this operation when: you only need to see the versions and their current configuration, not change it.

### Fabric 486 — Endpoint_ActivateMLModelEndpointVersion

This sibling turns on one specific version's endpoint rather than reading the list.

Choose Fabric 486 when: you need to bring a specific version's endpoint online.
Choose this operation when: you want to see which versions are already active or deactivated, not change their state.

### Fabric 487 — Endpoint_DeactivateMLModelEndpointVersion

This sibling turns off one specific version's endpoint rather than reading the list.

Choose Fabric 487 when: you need to shut down one particular version's endpoint.
Choose this operation when: you want to see the versions and their states, not change any of them.

### Fabric 488 — Endpoint_ScoreMLModelEndpointVersion

This sibling sends input data to one active version and returns predictions, rather than listing version metadata.

Choose Fabric 488 when: you have data ready to score against a specific active version.
Choose this operation when: you want an inventory of the versions themselves, not a prediction result.
