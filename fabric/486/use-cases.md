---
plane: Fabric
spotultra_id: "486"
operation_id: Endpoint_ActivateMLModelEndpointVersion
capability: ml/endpoint-versions/activate
method: POST
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}/activate
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 486 — Endpoint_ActivateMLModelEndpointVersion

## 1. Bringing a newly registered model version online

A data scientist has just registered a new version of a model and wants applications to be able to score against it. Activating that specific version's endpoint turns it on so it can begin serving prediction requests.

## 2. Restoring a previously deactivated version

A version's endpoint was turned off during a quiet period to save cost, and now traffic to that version is expected again. Activating the version's endpoint brings it back online without affecting any other version of the model.

## 3. Rolling a specific version back into service after a fix

A version had failed to activate earlier due to a data issue that has since been resolved, and it needs another chance to come online. Activating that named version's endpoint retries bringing it up, moving it out of its deactivated or failed state.
