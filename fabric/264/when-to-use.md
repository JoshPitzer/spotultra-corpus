---
plane: Fabric
spotultra_id: "264"
operation_id: Items_PublishEnvironment
capability: spark/environment/publish
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=false
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 264 — Items_PublishEnvironment

## Use this when

- You've staged new Spark libraries or settings for an environment and need to make them live.
- You want to use the stable, release version of the environment publish contract rather than a deprecated beta one.
- You need to track a publish operation as a long-running operation until it completes.
- You're building a new integration against environment publishing and want a contract that won't be retired.
- You need to confirm a staged environment definition took effect after a prior update-definition call.
- You want the publish response to potentially follow the 202-Accepted, poll-for-completion pattern rather than always waiting synchronously.
