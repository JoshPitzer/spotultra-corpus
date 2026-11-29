---
plane: Fabric
spotultra_id: "483"
operation_id: Endpoint_DeactivateAllMLModelEndpointVersions
capability: ml/endpoint-versions/deactivate-all
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/deactivateAll
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 483 — Endpoint_DeactivateAllMLModelEndpointVersions

## 1. Decommissioning a model that is no longer in use

A team has replaced an old model with a new one and needs to make sure the old model can no longer serve predictions from any of its versions. Deactivating all endpoint versions for the model turns off every version's endpoint in one call, without having to look up and deactivate each version individually.

## 2. Cutting compute costs during a quiet period

A model is scored infrequently but several of its versions were left running `AlwaysOn`. Rather than tracking down which versions are still active, deactivating all endpoint versions for the model stops all of them at once, cutting the ongoing compute cost until the model is needed again.

## 3. Responding to a problem with a model in production

A model has started producing bad predictions and the team needs to stop it from serving any more requests immediately while they investigate. Deactivating all endpoint versions halts every version's ability to serve scoring requests in one action, buying time to diagnose the issue without further exposure.
