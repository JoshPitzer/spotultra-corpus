---
plane: Fabric
spotultra_id: "488"
operation_id: Endpoint_ScoreMLModelEndpointVersion
capability: ml/endpoint-versions/score
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/score
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 488 — Endpoint_ScoreMLModelEndpointVersion

## Commonly confused with

### Fabric 482 — Endpoint_ListMLModelEndpointVersions

This sibling lists every version's metadata; it never sends data for scoring.

Choose Fabric 482 when: you want an inventory of the model's versions and their statuses.
Choose this operation when: you have data ready and want a prediction from one specific version.

### Fabric 483 — Endpoint_DeactivateAllMLModelEndpointVersions

This sibling deactivates every version's endpoint for the model; it never scores data.

Choose Fabric 483 when: you want to shut down all of the model's version endpoints.
Choose this operation when: you want a prediction from a specific, active version.

### Fabric 484 — Endpoint_GetMLModelEndpointVersion

This sibling reads the version's own configuration and status; it does not send data for scoring.

Choose Fabric 484 when: you want to check a version's status, signatures, or scale rule.
Choose this operation when: you want an actual prediction computed from your own input data.

### Fabric 485 — Endpoint_UpdateMLModelEndpointVersion

This sibling changes the version's scaling configuration; it doesn't process any scoring input.

Choose Fabric 485 when: you need to change how the version's endpoint scales.
Choose this operation when: you want to send data to the version and get predictions back.

### Fabric 486 — Endpoint_ActivateMLModelEndpointVersion

This sibling brings the version's endpoint online, a prerequisite for scoring to succeed, but it does not itself send data or return predictions.

Choose Fabric 486 when: the version isn't active yet and needs to be turned on first.
Choose this operation when: the version is already active and you're ready to send it data for prediction.

### Fabric 487 — Endpoint_DeactivateMLModelEndpointVersion

This sibling turns the version's endpoint off, which removes its ability to serve the scoring requests this operation sends.

Choose Fabric 487 when: you want to stop a version from being able to serve predictions at all.
Choose this operation when: you want to send input data to an active version and get predictions back.
