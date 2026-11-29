---
plane: Fabric
spotultra_id: "254"
operation_id: Items_CancelPublishEnvironment
capability: spark/environment/cancel-publish
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/cancelPublish
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 254 — Items_CancelPublishEnvironment

## Use this when

- An environment publish is running and needs to be stopped before it finishes.
- A publish was started by mistake and the staged changes should not go live yet.
- A long-running publish appears stuck or is taking longer than expected and needs to be halted.
- You need to abort a publish so a corrected definition can be staged and published instead.
- You want to confirm a publish operation's state has moved to Cancelled after requesting a stop.
