---
plane: Fabric
spotultra_id: "487"
operation_id: Endpoint_DeactivateMLModelEndpointVersion
capability: ml/endpoint-versions/deactivate
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/deactivate
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 487 — Endpoint_DeactivateMLModelEndpointVersion

## 1. Retiring one outdated version while keeping others live

A model has several active versions, and one older version has been fully replaced by a newer one but hasn't been cleaned up yet. Deactivating that specific version's endpoint takes it offline while every other version of the model keeps serving requests normally.

## 2. Cutting cost for a version that's no longer scored

A version of a model was used heavily during a project that has since wrapped up, and nobody sends it scoring requests anymore. Deactivating that version's endpoint stops the compute cost of keeping it running without affecting the model's other versions.

## 3. Pausing one version during an investigation

A specific version of a model is suspected of returning bad predictions, and the team wants to stop it from being used while they investigate, without disrupting the other versions that are working fine. Deactivating just that version's endpoint takes it out of service on its own.
