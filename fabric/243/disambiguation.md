---
plane: Fabric
spotultra_id: "243"
operation_id: Items_ListEnvironments
capability: spark/environment/list
method: GET
path: /v1/workspaces/{workspaceId}/environments
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 243 — Items_ListEnvironments

## Commonly confused with

### Fabric 244 — Items_CreateEnvironment

This sibling creates a new environment in a workspace rather than listing the environments that already exist there.

Choose Fabric 244 when: the goal is to provision a brand-new environment.
Choose this operation when: the goal is to see the environments that already exist in a workspace.

### Fabric 246 — Items_GetEnvironment

This sibling retrieves one specific environment by its ID rather than enumerating all environments in a workspace.

Choose Fabric 246 when: the environment ID is already known and only that one environment's properties are needed.
Choose this operation when: the full set of environments in a workspace needs to be discovered or browsed.

### Fabric 247 — Items_UpdateEnvironment

This sibling changes an existing environment's display name or description rather than reading a workspace's environment inventory.

Choose Fabric 247 when: an existing environment's properties need to change.
Choose this operation when: no changes are needed, just a listing of what exists.

### Fabric 245 — Items_DeleteEnvironment

This sibling permanently or soft-removes a single environment rather than listing them.

Choose Fabric 245 when: a specific environment needs to be removed from a workspace.
Choose this operation when: the goal is only to see what environments are present, not to remove any.

### Fabric 248 — Items_GetEnvironmentDefinition

This sibling returns one environment's code/definition content (Spark libraries, settings, custom files) rather than a workspace-wide list of environments and their metadata.

Choose Fabric 248 when: the actual definition content of one known environment is needed.
Choose this operation when: only the inventory of environments and their item-level metadata is needed, not definition content.

### Fabric 270 — Items_UpdateEnvironmentDefinition

This sibling replaces one environment's code/definition content rather than listing environments.

Choose Fabric 270 when: an environment's staged definition needs to be overwritten.
Choose this operation when: the task is discovery of existing environments, not modifying any of them.

### Fabric 264 — Items_PublishEnvironment

This sibling triggers publishing of one environment's staged changes rather than listing environments in a workspace.

Choose Fabric 264 when: a specific environment's pending changes need to go live.
Choose this operation when: the task is to see which environments exist, not to publish any of them.

### Fabric 265 — Items_Publish_Environment_(beta)

This sibling is the beta variant of triggering a publish for one environment, invoked with `?beta=true`, rather than listing environments in a workspace.

Choose Fabric 265 when: an integration still calling the deprecated beta publish contract needs to trigger a publish.
Choose this operation when: the task is to see which environments exist, not to publish any of them.

### Fabric 254 — Items_CancelPublishEnvironment

This sibling cancels an in-progress publish operation on one environment rather than listing environments.

Choose Fabric 254 when: a running publish for a specific environment needs to be stopped.
Choose this operation when: the task is discovering the environments in a workspace, not managing an in-progress publish.
