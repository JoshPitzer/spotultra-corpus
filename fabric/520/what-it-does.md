---
plane: Fabric
spotultra_id: "520"
operation_id: OneLakeLifecyclePolicy_ExportPolicy
capability: onelake/lifecycle-policy/export
method: POST
path: /v1/workspaces/{workspaceId}/onelake/lifecycle/exportPolicy
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 520 — OneLakeLifecyclePolicy_ExportPolicy

## Operation

POST `/v1/workspaces/{workspaceId}/onelake/lifecycle/exportPolicy` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation reads out the OneLake lifecycle management policy currently configured for one workspace. A lifecycle policy governs how OneLake automatically manages the storage tier of files over time — it is a set of rules, each combining a filter (which files the rule applies to, for example by blob type or a `prefixMatch` such as `*/diagnosticLogs` for diagnostic events routed to the workspace), an action (such as moving matching data to a cooler storage tier after a period of inactivity), and conditions on age or last-access time. OneLake reuses the same policy structure as Azure Storage lifecycle management, but does not support the `TierToArchive` action, the `Delete` action, or the `blobIndexMatch` filter.

The call takes no request body — only the target `workspaceId` in the path — and simply returns whatever policy is currently in effect for that workspace. It does not create, modify, or delete anything.

## What it returns or changes

Nothing in the workspace changes. The response is the current lifecycle policy: a `properties` object (containing `lastModifiedTime` and a `policy.rules` array, where each rule has a `name`, `enabled` flag, `type`, and a `definition` of `actions` and `filters`) and a `type` string identifying the underlying ARM resource type (`Microsoft.Storage/storageAccounts/managementPolicies`).

## Who can call it and at what scope

The result is scoped to the single workspace named by `workspaceId` — it does not aggregate policies across workspaces. The caller must hold the workspace's *admin* role, and needs the delegated scope `OneLake.Read.All` or `OneLake.ReadWrite.All`. Both interactive users and service principals or managed identities are supported.

## Limitations

Lifecycle settings are not allowed on "My Workspace" (`LifecycleNotAllowedForMyWorkspace`). If the workspace has no lifecycle policy defined, the call fails with `PolicyNotFound`. The service enforces a rate limit, returning `429` with a `Retry-After` header when exceeded. Other documented failures: `EntityNotFound` (workspace not found) and `UserNotAuthorizedForWorkspaceLifecycle`.
