---
plane: Fabric
spotultra_id: "739"
operation_id: Items_DeleteDeploymentPlan
capability: deployment-lifecycle/deployment-plan/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 739 — Items_DeleteDeploymentPlan

## Operation

DELETE `/v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes a deployment plan item from a workspace. fabric/32 and fabric/317 can reference a deployment plan item through their Beta deployment plan option, where the plan controls the order in which items are deployed and runs pre- and post-deployment actions.

## What it returns or changes

A successful call returns 200 with no body. With `hardDelete` set to `true` the item is permanently deleted and cannot be recovered; when it is false or omitted, the item is soft-deleted if the item type supports it. `ItemNotFound` is returned when the item does not exist.

## Who can call it and at what scope

The change is scoped to one item in one workspace. The caller must have write permissions for the deployment plan. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The deployment plan item is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
