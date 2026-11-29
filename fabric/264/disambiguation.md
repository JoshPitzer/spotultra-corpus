---
plane: Fabric
spotultra_id: "264"
operation_id: Items_PublishEnvironment
capability: spark/environment/publish
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=false
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 264 — Items_PublishEnvironment

## Commonly confused with

### Fabric 265 — Items_Publish_Environment_(beta)

This sibling is the same underlying publish endpoint invoked with `?beta=true` instead of `?beta=false`. Per the spec, the two are not simply interchangeable: this operation (`beta=false`) is marked as a long-running operation and its response set includes both `200 OK` and `202 Accepted`, meaning the publish can be tracked asynchronously via `Location`/`x-ms-operation-id`/`Retry-After` headers. The sibling's (`beta=true`) response set in its own spec entry has only `200 OK` — no `202 Accepted` — and it is not flagged as a long-running operation, so it always responds synchronously. The sibling's contract is scheduled for deprecation on March 31, 2027, at which point the `beta` default flips to `false`.

Choose Fabric 265 when: an existing integration is still pinned to the deprecated beta contract and explicitly passes `beta=true`.
Choose this operation when: publishing an environment's staged changes using the stable release contract, passing `beta=false`, with support for the long-running-operation response pattern.

### Fabric 243 — Items_ListEnvironments

This sibling lists environments in a workspace rather than publishing staged changes.

Choose Fabric 243 when: the goal is to see which environments exist.
Choose this operation when: a specific environment's staged changes need to go live.

### Fabric 244 — Items_CreateEnvironment

This sibling creates a new environment rather than publishing staged changes to an existing one.

Choose Fabric 244 when: no matching environment exists yet.
Choose this operation when: an existing environment's staged changes need to be published.

### Fabric 246 — Items_GetEnvironment

This sibling reads properties rather than publishing staged changes.

Choose Fabric 246 when: only the environment's current properties or publish state need to be checked.
Choose this operation when: the environment's staged changes need to actually go live.

### Fabric 247 — Items_UpdateEnvironment

This sibling changes item-level properties rather than publishing staged content changes.

Choose Fabric 247 when: only the display name or description needs to change.
Choose this operation when: staged Spark library or settings changes need to be published.

### Fabric 245 — Items_DeleteEnvironment

This sibling removes the environment rather than publishing its staged changes.

Choose Fabric 245 when: the environment needs to be deleted.
Choose this operation when: the environment should be kept and its staged changes made live.

### Fabric 248 — Items_GetEnvironmentDefinition

This sibling retrieves the definition rather than publishing staged changes.

Choose Fabric 248 when: the current definition content needs to be read.
Choose this operation when: staged definition changes need to be published live.

### Fabric 270 — Items_UpdateEnvironmentDefinition

This sibling stages a new definition rather than publishing it live.

Choose Fabric 270 when: a new definition needs to be staged first.
Choose this operation when: a definition already staged is ready to be published live.

### Fabric 254 — Items_CancelPublishEnvironment

This sibling cancels this publish operation rather than starting one.

Choose Fabric 254 when: a publish already in progress needs to be stopped.
Choose this operation when: a new publish needs to be started.
