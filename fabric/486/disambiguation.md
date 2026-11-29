---
plane: Fabric
spotultra_id: "486"
operation_id: Endpoint_ActivateMLModelEndpointVersion
capability: ml/endpoint-versions/activate
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 486 — Endpoint_ActivateMLModelEndpointVersion

## Commonly confused with

### Fabric 482 — Endpoint_ListMLModelEndpointVersions

This sibling only reads every version's status; it activates nothing.

Choose Fabric 482 when: you want to see which versions are already active before deciding what to activate.
Choose this operation when: you're ready to turn a specific version's endpoint on.

### Fabric 483 — Endpoint_DeactivateAllMLModelEndpointVersions

This sibling turns off every version's endpoint for the model — the broader inverse of activating one version.

Choose Fabric 483 when: you want to shut down all of the model's version endpoints.
Choose this operation when: you want to bring one specific version's endpoint online.

### Fabric 484 — Endpoint_GetMLModelEndpointVersion

This sibling only reads one version's current status; it activates nothing.

Choose Fabric 484 when: you want to check whether a version is already active before deciding to activate it.
Choose this operation when: you're ready to turn that version's endpoint on.

### Fabric 485 — Endpoint_UpdateMLModelEndpointVersion

This sibling updates general configuration, specifically the `scaleRule`, for a version that must already be enabled — it doesn't itself turn a version's endpoint on.

Choose Fabric 485 when: you need to change an already-active version's scaling behavior.
Choose this operation when: you need to bring the version's endpoint online in the first place.

### Fabric 487 — Endpoint_DeactivateMLModelEndpointVersion

This sibling deactivates this version's endpoint — the direct inverse action.

Choose Fabric 487 when: you need to turn a specific version's endpoint off.
Choose this operation when: you need to turn that version's endpoint on.

### Fabric 488 — Endpoint_ScoreMLModelEndpointVersion

This sibling sends data to an already-active version to get a prediction; it does not itself activate the version.

Choose Fabric 488 when: the version is already active and you have data ready to score.
Choose this operation when: the version isn't active yet and needs to be turned on before it can serve scoring requests.
