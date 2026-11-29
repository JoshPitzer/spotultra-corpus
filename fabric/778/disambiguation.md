---
plane: Fabric
spotultra_id: "778"
operation_id: Staging_GetPublishLog
capability: spark/environment/get-publish-log
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish/log
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 778 — Staging_GetPublishLog

## Commonly confused with

### Fabric 264 — Items_PublishEnvironment

`fabric/264` starts a publish of the environment's staged changes; this operation only downloads the log of the latest publish after its Spark job has finished.

Choose Fabric 264 when: you want to publish staged libraries or compute settings.

### Fabric 246 — Items_GetEnvironment

`fabric/246` returns the environment's properties, including its most recent publish state; this operation returns the raw driver log text of that publish.

Choose Fabric 246 when: you only need to know whether the publish is running, succeeded or failed.

### Fabric 254 — Items_CancelPublishEnvironment

`fabric/254` cancels a publish that is in progress; this operation reads the log of the latest publish and changes nothing.

Choose Fabric 254 when: you need to stop a running publish rather than read its log.
