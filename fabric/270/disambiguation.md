---
plane: Fabric
spotultra_id: "270"
operation_id: Items_UpdateEnvironmentDefinition
capability: spark/environment/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 270 — Items_UpdateEnvironmentDefinition

## Commonly confused with

### Fabric 243 — Items_ListEnvironments

This sibling lists all environments in a workspace rather than replacing one's code.

Choose Fabric 243 when: the goal is to discover which environments exist.
Choose this operation when: an existing environment's staged definition needs to be replaced.

### Fabric 244 — Items_CreateEnvironment

This sibling creates a new environment rather than replacing an existing one's code.

Choose Fabric 244 when: no matching environment exists yet.
Choose this operation when: an existing environment's staged definition needs to be overwritten.

### Fabric 246 — Items_GetEnvironment

This sibling returns item-level metadata properties rather than replacing the code/definition.

Choose Fabric 246 when: only the display name, description, or publish state is needed.
Choose this operation when: the environment's staged definition content itself needs to change.

### Fabric 247 — Items_UpdateEnvironment

This sibling modifies item-level properties (display name, description) rather than replacing the code.

Choose Fabric 247 when: only the display name or description needs to change.
Choose this operation when: the Spark libraries or settings need to be replaced.

### Fabric 245 — Items_DeleteEnvironment

This sibling removes the environment rather than replacing its code.

Choose Fabric 245 when: the environment needs to be deleted entirely.
Choose this operation when: the environment should be kept, with a new staged definition.

### Fabric 248 — Items_GetEnvironmentDefinition

This sibling retrieves the environment's code/definition rather than replacing it.

Choose Fabric 248 when: the current definition needs to be read, not changed.
Choose this operation when: a new definition needs to replace the current one.

### Fabric 264 — Items_PublishEnvironment

This sibling publishes staged changes (which may include definition changes) to the live environment, rather than staging a new definition.

Choose Fabric 264 when: a definition already staged is ready to go live.
Choose this operation when: the staged definition itself needs to be replaced first.

### Fabric 265 — Items_Publish_Environment_(beta)

This sibling is the beta variant of publishing staged changes, invoked with `?beta=true`, rather than staging a new definition.

Choose Fabric 265 when: an integration still calling the deprecated beta publish contract needs to trigger a publish.
Choose this operation when: the staged definition itself needs to be replaced.

### Fabric 254 — Items_CancelPublishEnvironment

This sibling cancels a publish rather than staging a new definition.

Choose Fabric 254 when: a running publish needs to be stopped.
Choose this operation when: a new definition needs to be staged.
