---
plane: Fabric
spotultra_id: "484"
operation_id: Endpoint_GetMLModelEndpointVersion
capability: ml/endpoint-versions/get
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 484 — Endpoint_GetMLModelEndpointVersion

## Commonly confused with

### Fabric 482 — Endpoint_ListMLModelEndpointVersions

This sibling returns every version's endpoint detail for the model rather than one named version.

Choose Fabric 482 when: you don't know which version names exist, or you need all of them.
Choose this operation when: you already know the specific version name you want.

### Fabric 483 — Endpoint_DeactivateAllMLModelEndpointVersions

This sibling deactivates every version's endpoint for the model; it doesn't read anything.

Choose Fabric 483 when: you want to shut down all of the model's version endpoints.
Choose this operation when: you want to read one version's current status without changing it.

### Fabric 485 — Endpoint_UpdateMLModelEndpointVersion

This sibling writes a change to one version's scaling configuration rather than only reading it.

Choose Fabric 485 when: you need to change a specific version's scale rule.
Choose this operation when: you only want to see the version's current state and configuration.

### Fabric 486 — Endpoint_ActivateMLModelEndpointVersion

This sibling is an action that turns one version's endpoint on, rather than a read.

Choose Fabric 486 when: you need to bring a specific version's endpoint online.
Choose this operation when: you want to check a version's status without changing it.

### Fabric 487 — Endpoint_DeactivateMLModelEndpointVersion

This sibling is an action that turns one version's endpoint off, rather than a read.

Choose Fabric 487 when: you need to shut down a specific version's endpoint.
Choose this operation when: you want to check a version's status without changing it.

### Fabric 488 — Endpoint_ScoreMLModelEndpointVersion

This sibling sends data to a version's active endpoint to get a prediction, rather than reading the version's configuration or status.

Choose Fabric 488 when: you have data ready to score against a specific active version.
Choose this operation when: you want to know the version's status, signatures, or scale rule, not get a prediction.
