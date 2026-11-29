---
plane: Fabric
spotultra_id: "823"
operation_id: Items_CreateDeploymentPlan
capability: deployment-lifecycle/deployment-plan/create
method: POST
path: /v1/workspaces/{workspaceId}/deploymentPlans
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 823 — Items_CreateDeploymentPlan

## Operation

POST `/v1/workspaces/{workspaceId}/deploymentPlans` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a deployment plan item in a workspace, optionally with its definition and a sensitivity label. fabric/32 and fabric/317 can reference a deployment plan item through their Beta deployment plan option, where the plan controls the order in which items are deployed and runs pre- and post-deployment actions.

## What it returns or changes

The body needs `displayName` and may carry `description` (up to 256 characters), `folderId` (the workspace is used when omitted), `definition` (`format` and `parts`) and `sensitivityLabelSettings`. The call can be long-running: it returns 201 with the created item (the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `logicalId`, `sensitivityLabel` and `defaultIdentity`) or 202 while provisioning is in progress, to be followed through the long-running operation APIs. Errors include `ItemDisplayNameAlreadyInUse`, `CorruptedPayload` and `WorkspaceItemsLimitExceeded`.

## Who can call it and at what scope

The change is scoped to one workspace. The caller must have a contributor workspace role. Required delegated scope: Item.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The deployment plan item is in Preview. The workspace must be on a supported Fabric capacity. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded.
