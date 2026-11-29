---
plane: Fabric
spotultra_id: "247"
operation_id: Items_UpdateEnvironment
capability: spark/environment/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 247 — Items_UpdateEnvironment

## Commonly confused with

### Fabric 243 — Items_ListEnvironments

This sibling lists all environments in a workspace rather than modifying one.

Choose Fabric 243 when: the goal is to see what environments exist.
Choose this operation when: an existing, already-identified environment's properties need to change.

### Fabric 244 — Items_CreateEnvironment

This sibling creates a brand-new environment rather than modifying an existing one.

Choose Fabric 244 when: no matching environment exists yet.
Choose this operation when: the environment already exists and only its display name or description needs to change.

### Fabric 246 — Items_GetEnvironment

This sibling reads this environment's current item-level properties rather than changing them.

Choose Fabric 246 when: only the current properties need to be viewed, with no changes.
Choose this operation when: the environment's display name or description needs to be changed.

### Fabric 245 — Items_DeleteEnvironment

This sibling removes this environment entirely rather than modifying its properties.

Choose Fabric 245 when: the environment needs to be removed altogether.
Choose this operation when: the environment should be kept, just with an updated display name or description.

### Fabric 248 — Items_GetEnvironmentDefinition

This sibling returns the environment's code/definition rather than changing its item-level properties (display name, description).

Choose Fabric 248 when: the actual definition content needs to be read.
Choose this operation when: only the display name or description needs to change, not the definition.

### Fabric 270 — Items_UpdateEnvironmentDefinition

This sibling replaces the environment's code/definition content, not its item-level properties.

Choose Fabric 270 when: the environment's staged Spark libraries or settings need to be replaced.
Choose this operation when: only the display name or description needs to change.

### Fabric 264 — Items_PublishEnvironment

This sibling publishes staged changes rather than changing item-level properties like display name.

Choose Fabric 264 when: pending staged changes need to go live.
Choose this operation when: only the display name or description needs to change, with no publish involved.

### Fabric 265 — Items_Publish_Environment_(beta)

This sibling is the beta variant of publishing staged changes, invoked with `?beta=true`, rather than changing item-level properties.

Choose Fabric 265 when: an integration still calling the deprecated beta publish contract needs to trigger a publish.
Choose this operation when: only the display name or description needs to change.

### Fabric 254 — Items_CancelPublishEnvironment

This sibling cancels a publish rather than changing item-level properties.

Choose Fabric 254 when: a running publish needs to be stopped.
Choose this operation when: only the display name or description needs to change.
