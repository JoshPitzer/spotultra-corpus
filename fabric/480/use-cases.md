---
plane: Fabric
spotultra_id: "480"
operation_id: Endpoint_GetMLModelEndpoint
capability: ml/model-endpoint/get
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 480 — Endpoint_GetMLModelEndpoint

## 1. Checking whether the endpoint is ready before scoring

Before sending a batch of records for prediction, an application wants to confirm the model's default endpoint is `Active` rather than still `Activating` or in a `Failed` state. Getting the endpoint's status lets the application decide whether to proceed or wait.

## 2. Discovering the expected input schema for a model

A developer integrating with an ML Model's endpoint needs to know exactly which fields, types, and required flags the model expects as input before constructing a scoring request. Reading the endpoint's `inputSignature` and `outputSignature` supplies that contract.

## 3. Diagnosing a failed model activation

After a model version fails to activate, an operator wants to understand why before retrying. Getting the endpoint returns `defaultVersionInfo.failureDetails` with the error code and message describing the activation failure.
