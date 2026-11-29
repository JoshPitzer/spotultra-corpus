---
plane: Fabric
spotultra_id: "603"
operation_id: WorkspaceSettings_UpdateSparkSettings
capability: spark/spark-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/spark/settings
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 603 — WorkspaceSettings_UpdateSparkSettings

## Operation

PATCH `/v1/workspaces/{workspaceId}/spark/settings` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the Spark configuration settings for a whole workspace. It is workspace-scoped: the change applies to the one consolidated set of settings that governs how Spark compute behaves for every Spark item in that workspace, not to any single item. Only the fields supplied in the request body are changed; the rest of the workspace's Spark settings remain as they were.

The settings that can be updated cover automatic logging (`automaticLog.enabled`), high-concurrency session sharing for notebooks (`highConcurrency.notebookInteractiveRunEnabled`/`notebookPipelineRunEnabled`), compute pool configuration (`pool.customizeComputeEnabled`, `pool.defaultPool` — which can be set by pool ID, `pool.starterPool.maxNodeCount`/`maxExecutors`), the workspace's default Spark environment (`environment.name`, `environment.runtimeVersion`), and Spark job admission/session-timeout behavior (`job.conservativeJobAdmissionEnabled`, `job.sessionTimeoutInMinutes`, up to 20160 minutes / 14 days).

## What it returns or changes

The response is the resulting `WorkspaceSparkSettings` object, reflecting the workspace's full Spark settings after the update is applied. The tenant-state change is limited to the workspace-level Spark settings fields supplied in the request; every Spark item in the workspace is subsequently governed by the updated settings (for example, a new default compute pool, a new session timeout, or a changed default environment).

## Who can call it and at what scope

The change applies to, and is scoped to, the entire workspace identified by `workspaceId`. The caller must have an *admin* workspace role. The required delegated scope is Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header indicating how long to wait before retrying. The common error `UnknownError` indicates an error occurred, with no more specific error code documented. No other rate limits, preview flags, or plan restrictions are stated.
