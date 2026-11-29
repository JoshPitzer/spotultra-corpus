---
plane: Fabric
spotultra_id: "825"
operation_id: Items_UpdateDeploymentPlanDefinition
capability: deployment-lifecycle/deployment-plan/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 825 — Items_UpdateDeploymentPlanDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Replaces the definition of an existing deployment plan with the definition parts supplied in the request. The plan's sensitivity label is not affected.

## What it returns or changes

The body carries `definition` with required `parts` and an optional `format`. When `updateMetadata` is true and a `.platform` file is included, the item's metadata is also updated from that file. Returns 200 with no body, or 202 while the update is in progress, to be followed through the long-running operation APIs. Errors include `OperationNotSupportedForItem` and `CorruptedPayload`.

## Who can call it and at what scope

The change is scoped to one item in one workspace. The caller must have read and write permissions for the deployment plan. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The deployment plan item is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
