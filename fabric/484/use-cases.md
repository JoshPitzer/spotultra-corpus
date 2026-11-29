---
plane: Fabric
spotultra_id: "484"
operation_id: Endpoint_GetMLModelEndpointVersion
capability: ml/endpoint-versions/get
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions/{name}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 484 — Endpoint_GetMLModelEndpointVersion

## 1. Confirming a version is ready before sending scoring requests

An application is about to send data to version "3" of a model for prediction and wants to be sure that version's endpoint is actually `Active` first. Getting that one version's endpoint detail returns its current status directly, without pulling information about every other version of the model.

## 2. Understanding why a specific version's activation failed

A version was activated earlier but predictions are not coming back as expected. Getting that version's endpoint detail returns its `failureDetails`, including the error code and message, so the cause of the failure can be identified without inspecting the whole model's version list.

## 3. Building a scoring request that matches a version's expected inputs

A developer needs to know exactly which fields, types, and required flags a particular version's endpoint expects before constructing a request. Getting that version's endpoint detail returns its `inputSignature` and `outputSignature`, giving the exact shape of data the version accepts and returns.
