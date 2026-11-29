---
plane: Fabric
spotultra_id: "778"
operation_id: Staging_GetPublishLog
capability: spark/environment/get-publish-log
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish/log
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 778 — Staging_GetPublishLog

## Operation

GET `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish/log` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Downloads the driver stdout log of the latest publish of a Fabric environment, as UTF-8 plain text, whether that publish succeeded or failed. The log exists only when the latest publish ran a Spark job and that job has finished.

## What it returns or changes

This is a read operation and changes nothing. A 200 response returns the log as a file body with a `Content-Disposition` header for download. Logs larger than 50 MB are cut at exactly 50 MB, end with a one-line truncation marker, and come with the `x-ms-log-truncated` header set to `true`.

## Who can call it and at what scope

The call is scoped to one environment item in one workspace. Although it only reads, the caller needs write permission on the environment item. Delegated scopes: Item.ReadWrite.All or Environment.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

Only the latest publish's log is available. Documented errors: `NoSparkJobExecuted` when the latest publish ran no Spark job (so there is no log), `PublishInProgress` while that job is still running, and `EnvironmentNotFound` when the environment does not exist or the caller lacks access. Output is capped at 50 MB. A 429 response carries a `Retry-After` header. No preview or beta status is stated.
