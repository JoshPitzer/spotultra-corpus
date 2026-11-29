---
plane: Fabric
spotultra_id: "254"
operation_id: Items_CancelPublishEnvironment
capability: spark/environment/cancel-publish
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/cancelPublish
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 254 — Items_CancelPublishEnvironment

## Commonly confused with

### Fabric 264 — Items_PublishEnvironment

This sibling starts a publish operation rather than cancelling one already in progress.

Choose Fabric 264 when: an environment's staged changes need to be published live.
Choose this operation when: a publish already in progress needs to be stopped.

### Fabric 265 — Items_Publish_Environment_(beta)

This sibling starts the beta variant of publishing, invoked with `?beta=true`, rather than cancelling one in progress.

Choose Fabric 265 when: an integration still calling the deprecated beta publish contract needs to trigger a publish.
Choose this operation when: a publish already in progress needs to be stopped.

### Fabric 243 — Items_ListEnvironments

This sibling lists environments in a workspace rather than cancelling a publish.

Choose Fabric 243 when: the goal is to see which environments exist.
Choose this operation when: a running publish on a specific environment needs to be stopped.

### Fabric 244 — Items_CreateEnvironment

This sibling creates a new environment rather than cancelling a publish.

Choose Fabric 244 when: no matching environment exists yet.
Choose this operation when: a publish already running on an existing environment needs to be cancelled.

### Fabric 246 — Items_GetEnvironment

This sibling reads properties rather than cancelling a publish.

Choose Fabric 246 when: only the environment's current publish state needs to be checked.
Choose this operation when: an in-progress publish needs to actually be stopped.

### Fabric 247 — Items_UpdateEnvironment

This sibling changes item-level properties rather than cancelling a publish.

Choose Fabric 247 when: only the display name or description needs to change.
Choose this operation when: a running publish needs to be stopped.

### Fabric 245 — Items_DeleteEnvironment

This sibling removes the environment rather than cancelling a publish.

Choose Fabric 245 when: the environment needs to be removed entirely.
Choose this operation when: the environment should be kept, but its in-progress publish stopped.

### Fabric 248 — Items_GetEnvironmentDefinition

This sibling retrieves the definition rather than cancelling a publish.

Choose Fabric 248 when: the current definition content needs to be read.
Choose this operation when: a running publish needs to be stopped.

### Fabric 270 — Items_UpdateEnvironmentDefinition

This sibling stages a new definition rather than cancelling a publish.

Choose Fabric 270 when: a new definition needs to be staged.
Choose this operation when: a publish already in progress needs to be stopped first.
