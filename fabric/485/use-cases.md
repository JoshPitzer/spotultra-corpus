---
plane: Fabric
spotultra_id: "485"
operation_id: Endpoint_UpdateMLModelEndpointVersion
capability: ml/endpoint-versions/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 485 — Endpoint_UpdateMLModelEndpointVersion

## 1. Cutting idle compute cost for a rarely-used model version

A version of a model is only scored a few times a day, but its endpoint has been left running always-on. Updating that version's endpoint configuration to `AllowScaleToZero` lets it spin down between requests, cutting the cost of keeping it running continuously.

## 2. Keeping a critical version responsive under load

A different version of the model is scored frequently and can't afford the delay of scaling up from zero on each request. Updating that version's endpoint configuration to `AlwaysOn` ensures it stays warm and responds immediately to every scoring request.

## 3. Adjusting one version's behavior without disturbing others

A team manages several versions of the same model side by side, each tuned differently, and needs to change just one version's scaling behavior after reviewing its usage pattern. Updating that specific named version's endpoint configuration applies the change only to that version, leaving every other version's settings untouched.
