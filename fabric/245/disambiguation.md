---
plane: Fabric
spotultra_id: "245"
operation_id: Items_DeleteEnvironment
capability: spark/environment/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 245 — Items_DeleteEnvironment

## Commonly confused with

### Fabric 243 — Items_ListEnvironments

This sibling lists all environments in a workspace rather than removing one.

Choose Fabric 243 when: the goal is to see what environments exist, perhaps before deciding what to delete.
Choose this operation when: a specific, already-identified environment needs to be removed.

### Fabric 244 — Items_CreateEnvironment

This sibling creates a new environment rather than removing an existing one.

Choose Fabric 244 when: a new environment needs to be added.
Choose this operation when: an existing environment needs to be removed.

### Fabric 246 — Items_GetEnvironment

This sibling reads this environment's properties rather than removing it.

Choose Fabric 246 when: only the environment's current properties need to be checked.
Choose this operation when: the environment needs to be removed entirely.

### Fabric 247 — Items_UpdateEnvironment

This sibling modifies this environment's properties rather than removing it entirely.

Choose Fabric 247 when: the environment should be kept but its display name or description changed.
Choose this operation when: the environment itself needs to be removed.

### Fabric 248 — Items_GetEnvironmentDefinition

This sibling returns the environment's code/definition rather than removing the environment.

Choose Fabric 248 when: the definition content needs to be read before any decision to remove it.
Choose this operation when: the environment needs to be deleted.

### Fabric 270 — Items_UpdateEnvironmentDefinition

This sibling replaces the environment's code/definition rather than removing the environment.

Choose Fabric 270 when: the environment should be kept but its staged definition replaced.
Choose this operation when: the environment itself needs to be removed.

### Fabric 264 — Items_PublishEnvironment

This sibling publishes staged changes rather than removing the environment.

Choose Fabric 264 when: pending changes on the environment need to go live.
Choose this operation when: the environment needs to be removed, not published.

### Fabric 265 — Items_Publish_Environment_(beta)

This sibling is the beta variant of publishing staged changes, invoked with `?beta=true`, rather than removing the environment.

Choose Fabric 265 when: an integration still calling the deprecated beta publish contract needs to trigger a publish.
Choose this operation when: the environment needs to be removed, not published.

### Fabric 254 — Items_CancelPublishEnvironment

This sibling cancels a publish rather than removing the environment.

Choose Fabric 254 when: a running publish needs to be stopped, but the environment itself should remain.
Choose this operation when: the environment itself needs to be removed.
