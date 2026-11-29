---
plane: Fabric
spotultra_id: "487"
operation_id: Endpoint_DeactivateMLModelEndpointVersion
capability: ml/endpoint-versions/deactivate
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 487 — Endpoint_DeactivateMLModelEndpointVersion

## Commonly confused with

### Fabric 482 — Endpoint_ListMLModelEndpointVersions

This sibling only reads every version's status; it deactivates nothing.

Choose Fabric 482 when: you want to see which versions are active before deciding what to deactivate.
Choose this operation when: you're ready to turn a specific version's endpoint off.

### Fabric 483 — Endpoint_DeactivateAllMLModelEndpointVersions

This sibling deactivates every version's endpoint for the model in one call, a broader action than this operation's single-version deactivate.

Choose Fabric 483 when: you want to shut down all of the model's version endpoints at once.
Choose this operation when: you want to turn off just one specific version and leave the others running.

### Fabric 484 — Endpoint_GetMLModelEndpointVersion

This sibling only reads one version's current status; it deactivates nothing.

Choose Fabric 484 when: you want to check whether a version is active before deciding to deactivate it.
Choose this operation when: you're ready to turn that version's endpoint off.

### Fabric 485 — Endpoint_UpdateMLModelEndpointVersion

This sibling updates general configuration, specifically the `scaleRule`, for a version — it doesn't turn the version's endpoint off.

Choose Fabric 485 when: you need to change an active version's scaling behavior.
Choose this operation when: you need to take that version's endpoint offline entirely.

### Fabric 486 — Endpoint_ActivateMLModelEndpointVersion

This sibling activates this version's endpoint — the direct inverse action.

Choose Fabric 486 when: you need to turn a specific version's endpoint on.
Choose this operation when: you need to turn that version's endpoint off.

### Fabric 488 — Endpoint_ScoreMLModelEndpointVersion

This sibling sends data to a version's endpoint for a prediction, which requires the version to be active — the opposite condition from this operation's effect.

Choose Fabric 488 when: the version is active and you have data ready to score against it.
Choose this operation when: you want to stop that version from being able to serve scoring requests at all.
