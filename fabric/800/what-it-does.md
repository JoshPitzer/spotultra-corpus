---
plane: Fabric
spotultra_id: "800"
operation_id: Items_UpdateDeploymentPlan
capability: deployment-lifecycle/deployment-plan/update
method: PATCH
path: /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 800 — Items_UpdateDeploymentPlan

## Operation

PATCH `/v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the display name and description of a deployment plan item. It changes item properties only, not the plan's definition.

## What it returns or changes

The body may carry `displayName` (following the item type's naming rules) and `description` (up to 256 characters). Returns 200 with the updated item (the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `logicalId`, `sensitivityLabel` and `defaultIdentity`). Errors include `ItemNotFound` and `InvalidRequest`.

## Who can call it and at what scope

The change is scoped to one item in one workspace. The caller must have read and write permissions for the deployment plan. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The deployment plan item is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
