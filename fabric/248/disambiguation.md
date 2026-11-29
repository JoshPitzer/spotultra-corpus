---
plane: Fabric
spotultra_id: "248"
operation_id: Items_GetEnvironmentDefinition
capability: spark/environment/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 248 — Items_GetEnvironmentDefinition

## Commonly confused with

### Fabric 243 — Items_ListEnvironments

This sibling lists all environments in a workspace rather than returning one environment's code/definition.

Choose Fabric 243 when: the goal is to discover which environments exist.
Choose this operation when: a specific environment's definition content needs to be retrieved.

### Fabric 244 — Items_CreateEnvironment

This sibling creates a new environment rather than returning an existing one's code.

Choose Fabric 244 when: no matching environment exists yet.
Choose this operation when: an existing environment's definition content needs to be read.

### Fabric 246 — Items_GetEnvironment

This sibling returns the environment's item-level metadata properties, not its actual code/definition content.

Choose Fabric 246 when: only the display name, description, or publish state is needed.
Choose this operation when: the actual Spark libraries, settings, or other definition parts are needed.

### Fabric 247 — Items_UpdateEnvironment

This sibling modifies the environment's item-level properties rather than returning its code.

Choose Fabric 247 when: the display name or description needs to change.
Choose this operation when: the current definition content needs to be read.

### Fabric 245 — Items_DeleteEnvironment

This sibling removes the environment rather than returning its code/definition.

Choose Fabric 245 when: the environment needs to be deleted.
Choose this operation when: the environment should remain, and its definition content needs to be retrieved.

### Fabric 270 — Items_UpdateEnvironmentDefinition

This sibling replaces the environment's code/definition rather than retrieving it.

Choose Fabric 270 when: a new definition needs to be staged in place of the current one.
Choose this operation when: the current definition needs to be read, not changed.

### Fabric 264 — Items_PublishEnvironment

This sibling publishes staged changes rather than retrieving the current definition.

Choose Fabric 264 when: pending staged changes need to go live.
Choose this operation when: the current definition content itself needs to be retrieved, not published.

### Fabric 265 — Items_Publish_Environment_(beta)

This sibling is the beta variant of publishing staged changes, invoked with `?beta=true`, rather than retrieving the definition.

Choose Fabric 265 when: an integration still calling the deprecated beta publish contract needs to trigger a publish.
Choose this operation when: the definition content itself needs to be retrieved.

### Fabric 254 — Items_CancelPublishEnvironment

This sibling cancels a publish rather than retrieving the definition.

Choose Fabric 254 when: a running publish needs to be stopped.
Choose this operation when: the current definition content needs to be read.
