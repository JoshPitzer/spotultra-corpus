---
plane: Fabric
spotultra_id: "602"
operation_id: WorkspaceSettings_GetSparkSettings
capability: spark/spark-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/spark/settings
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 602 — WorkspaceSettings_GetSparkSettings

## Operation

GET `/v1/workspaces/{workspaceId}/spark/settings` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the current Spark configuration settings for a whole workspace. It is workspace-scoped: it reads one consolidated set of settings that govern how Spark compute behaves for every Spark item (notebooks, spark job definitions, and so on) in that workspace, rather than settings for any single item.

The settings cover automatic logging, high-concurrency session sharing for notebooks, compute pool configuration, the workspace's default Spark environment, and Spark job admission/session-timeout behavior.

## What it returns or changes

The response is a `WorkspaceSparkSettings` object with five groups of settings: `automaticLog.enabled` (whether Spark automatically logs machine learning experiments); `highConcurrency.notebookInteractiveRunEnabled` and `notebookPipelineRunEnabled` (whether interactive and pipeline notebook runs can share a high-concurrency session); `pool.customizeComputeEnabled`, `pool.defaultPool` (the workspace's default compute pool), and `pool.starterPool.maxNodeCount`/`maxExecutors` (starter pool sizing limits); `environment.name` and `environment.runtimeVersion` (the workspace's default Spark environment and runtime version); and `job.conservativeJobAdmissionEnabled` and `job.sessionTimeoutInMinutes` (job admission behavior and how long inactive Spark sessions run before being terminated, up to 20160 minutes / 14 days). This is a read-only operation; it changes no tenant state.

## Who can call it and at what scope

The settings returned apply to, and are scoped to, the entire workspace identified by `workspaceId` — they are not scoped to any single Spark item within it. The caller must have a *viewer* or higher workspace role. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header indicating how long to wait before retrying. The common error `UnknownError` indicates an error occurred, with no more specific error code documented. No other rate limits, preview flags, or plan restrictions are stated.
