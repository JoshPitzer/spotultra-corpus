---
plane: Fabric
spotultra_id: "775"
operation_id: Items_GetDeploymentPlan
capability: deployment-lifecycle/deployment-plan/get
method: GET
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 775 — Items_GetDeploymentPlan

## Operation

GET `/v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets the properties of one deployment plan item by workspace ID and item ID. It returns metadata, not the plan's definition. fabric/32 and fabric/317 can reference a deployment plan item through their Beta deployment plan option, where the plan controls the order in which items are deployed and runs pre- and post-deployment actions.

## What it returns or changes

Returns 200 with the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `logicalId`, `sensitivityLabel` and `defaultIdentity`. `ItemNotFound` is returned when the item does not exist. The plan's content is read with fabric/824.

## Who can call it and at what scope

The read is scoped to one item in one workspace. The caller must have read permissions for the deployment plan. Required delegated scopes: Item.Read.All or Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The deployment plan item is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
