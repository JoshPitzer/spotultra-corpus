---
plane: Fabric
spotultra_id: "778"
operation_id: Staging_GetPublishLog
capability: spark/environment/get-publish-log
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish/log
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 778 — Staging_GetPublishLog

## Use this when

- My environment publish failed and I want the Spark driver output to see why.
- I want to confirm what a successful publish actually did when installing libraries.
- I need to attach the publish log to a support ticket or build record.
- I'm automating publishes and want to save the log after each one finishes.
