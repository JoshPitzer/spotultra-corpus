---
plane: Fabric
spotultra_id: "482"
operation_id: Endpoint_ListMLModelEndpointVersions
capability: ml/endpoint-versions/list
method: GET
path: /v1/workspaces/{workspaceId}/mlmodels/{modelId}/endpoint/versions
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 482 — Endpoint_ListMLModelEndpointVersions

## 1. Checking which model versions are live before a deployment change

A data scientist is about to promote a new version of a model and wants to see, at a glance, which existing versions currently have an active endpoint before deciding whether to deactivate any of them. Listing all endpoint versions shows every version's status in one response, so they can plan the change without guessing which versions are still serving traffic.

## 2. Investigating why a version's endpoint never came online

A version was expected to be serving predictions but nobody is sure whether it activated successfully. Rather than trying version names one at a time, listing all endpoint versions surfaces every version's status together, including any that are `Failed`, along with the failure details that explain what went wrong.

## 3. Auditing endpoint scaling configuration across a model's versions

Someone responsible for cost control wants to know how many of a model's versions are configured `AlwaysOn` versus `AllowScaleToZero`, since always-on versions keep compute running continuously. Listing all endpoint versions returns each version's `scaleRule` alongside its status, giving a complete picture in a single call.
