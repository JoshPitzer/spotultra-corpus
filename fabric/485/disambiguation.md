---
plane: Fabric
spotultra_id: "485"
operation_id: Endpoint_UpdateMLModelEndpointVersion
capability: ml/endpoint-versions/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 485 — Endpoint_UpdateMLModelEndpointVersion

## Commonly confused with

### Fabric 482 — Endpoint_ListMLModelEndpointVersions

This sibling reads all versions' endpoint detail; it makes no configuration change.

Choose Fabric 482 when: you want to see every version's current configuration and status.
Choose this operation when: you're ready to change one specific version's scale rule.

### Fabric 483 — Endpoint_DeactivateAllMLModelEndpointVersions

This sibling deactivates every version's endpoint for the model, a different action than updating one version's configuration.

Choose Fabric 483 when: you want to shut down all of the model's version endpoints.
Choose this operation when: you want to change one version's scaling configuration, not its activation state.

### Fabric 484 — Endpoint_GetMLModelEndpointVersion

This sibling only reads a version's current detail; it makes no change.

Choose Fabric 484 when: you want to check a version's current configuration before deciding whether to change it.
Choose this operation when: you're ready to write a new scale rule for that version.

### Fabric 486 — Endpoint_ActivateMLModelEndpointVersion

This sibling changes the version's activation state (turns its endpoint on) rather than its scaling configuration; per the spec, activation and this operation's `scaleRule` update are distinct fields on the version — one governs whether the endpoint is serving at all, the other governs how it scales while serving.

Choose Fabric 486 when: you need to bring a specific version's endpoint online.
Choose this operation when: you need to change how an already-enabled version's endpoint scales, not whether it's on.

### Fabric 487 — Endpoint_DeactivateMLModelEndpointVersion

This sibling changes the version's activation state (turns its endpoint off) rather than its scaling configuration.

Choose Fabric 487 when: you need to shut down a specific version's endpoint.
Choose this operation when: you need to change an already-enabled version's scaling configuration, not turn it off.

### Fabric 488 — Endpoint_ScoreMLModelEndpointVersion

This sibling sends data to a version for a prediction; it does not change any configuration.

Choose Fabric 488 when: you have data ready to score against a specific active version.
Choose this operation when: you want to change that version's scale rule, not get a prediction from it.
