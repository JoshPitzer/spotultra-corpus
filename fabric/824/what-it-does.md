---
plane: Fabric
spotultra_id: "824"
operation_id: Items_GetDeploymentPlanDefinition
capability: deployment-lifecycle/deployment-plan/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 824 — Items_GetDeploymentPlanDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the definition of a deployment plan, its content as a set of definition parts, for export, review or reuse.

## What it returns or changes

Returns 200 with `definition`, holding `format` and `parts` (each with a path, a payload and a payload type). The optional `format` query parameter picks the format. The sensitivity label is not part of the definition. The call can be long-running and may return 202 while the definition is being retrieved, to be followed through the long-running operation APIs. `OperationNotSupportedForItem` is a documented error.

## Who can call it and at what scope

The read is scoped to one item in one workspace. The caller must have read and write permissions for the deployment plan (read alone is not enough). Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The deployment plan item is in Preview. To get the definition of a plan protected by an encrypted sensitivity label, the caller needs usage rights that allow removing the label. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
