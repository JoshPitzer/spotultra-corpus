---
plane: Fabric
spotultra_id: "521"
operation_id: OneLakeLifecyclePolicy_ImportPolicy
capability: onelake/lifecycle-policy/import
method: POST
path: /v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 521 — OneLakeLifecyclePolicy_ImportPolicy

## Operation

POST `/v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates or completely replaces the OneLake lifecycle management policy for one workspace. A lifecycle policy is a set of rules — each combining a filter (for example, blob types, or a `prefixMatch` scoping the rule to a particular item, such as `"MyLakehouse.Lakehouse/Files/data"`, or to all diagnostic events via `*/diagnosticLogs`) with an action that changes the storage tier of matching data over time (for example, moving data to a cooler tier after a period without access, or automatically promoting it back to a hotter tier). OneLake reuses the Azure Storage lifecycle management policy structure, but does not support the `TierToArchive` action, the `Delete` action, or the `blobIndexMatch` filter.

The call always replaces the entire policy — there is no partial update. Submitting a rules array with one or more rules creates the policy if none existed, or overwrites the existing one in full. Submitting an empty rules array removes the workspace's lifecycle policy entirely.

## What it returns or changes

The workspace's OneLake lifecycle policy is set to exactly the `properties.policy.rules` sent in the request body (or cleared if an empty array is sent). The response echoes back the saved policy: `properties` (including the new `lastModifiedTime` and the `policy.rules` that now apply) and `type`, the underlying ARM resource type.

## Who can call it and at what scope

The change applies to the single workspace named by `workspaceId` — it does not affect other workspaces. The caller must hold the workspace's *admin* role, and needs the delegated scope `OneLake.ReadWrite.All`. Both interactive users and service principals or managed identities are supported.

## Limitations

The `tierToArchive` action, the `delete` action, and the `blobIndexMatch` filter are not supported by OneLake, even though they exist in the Azure Storage lifecycle management structure this API reuses. Lifecycle settings cannot be applied to "My Workspace" (`LifecycleNotAllowedForMyWorkspace`). An invalid request body fails with `InvalidInput`. The service enforces a rate limit, returning `429` with a `Retry-After` header when exceeded. Other documented failures: `EntityNotFound` (workspace not found) and `UserNotAuthorizedForWorkspaceLifecycle`.
