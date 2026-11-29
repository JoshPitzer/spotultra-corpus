---
plane: Fabric
spotultra_id: "778"
operation_id: Staging_GetPublishLog
capability: spark/environment/get-publish-log
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish/log
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 778 — Staging_GetPublishLog

## 1. Debugging a failed library publish

A data engineer adds a custom wheel to an environment and starts a publish with `fabric/264`. The environment's publish state, read with `fabric/246`, shows a failure. They call `fabric/778` to download the driver log and find the dependency conflict that broke the install.

## 2. Archiving publish logs in a release pipeline

A deployment pipeline publishes environment changes with `fabric/264` and waits for the operation to finish. It then calls `fabric/778` and stores the returned text with the release, checking the `x-ms-log-truncated` header to note when the log was cut at 50 MB.

## 3. Handling a log that is not ready yet

An operator calls `fabric/778` while a publish is still running and receives `PublishInProgress`. They wait, or cancel the stuck publish with `fabric/254`, and request the log again once the Spark job has completed.
