---
plane: Fabric
spotultra_id: "774"
operation_id: Items_ListDeploymentPlans
capability: deployment-lifecycle/deployment-plan/list
method: GET
path: /v1/workspaces/{workspaceId}/deploymentPlans
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 774 — Items_ListDeploymentPlans

## Operation

GET `/v1/workspaces/{workspaceId}/deploymentPlans` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the deployment plan items in a workspace, optionally limited to a folder. fabric/32 and fabric/317 can reference a deployment plan item through their Beta deployment plan option, where the plan controls the order in which items are deployed and runs pre- and post-deployment actions.

## What it returns or changes

Returns 200 with a `value` array of deployment plans, each with the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `logicalId`, `sensitivityLabel` and `defaultIdentity`. `rootFolderId` limits the list to one folder and `recursive` (default true) decides whether nested folders are included. The list is paginated with `continuationToken` and `continuationUri`.

## Who can call it and at what scope

The read is scoped to one workspace. The caller must have a viewer workspace role. Required delegated scopes: Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The deployment plan item is in Preview. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded. Results are paginated.
