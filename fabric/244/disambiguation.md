---
plane: Fabric
spotultra_id: "244"
operation_id: Items_CreateEnvironment
capability: spark/environment/create
method: POST
path: /v1/workspaces/{workspaceId}/environments
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 244 — Items_CreateEnvironment

## Commonly confused with

### Fabric 243 — Items_ListEnvironments

This sibling lists the environments that already exist in a workspace rather than creating a new one.

Choose Fabric 243 when: the goal is to see what environments already exist.
Choose this operation when: the goal is to provision a brand-new environment.

### Fabric 246 — Items_GetEnvironment

This sibling retrieves an existing environment's properties by ID rather than creating a new environment.

Choose Fabric 246 when: an environment already exists and its current properties need to be read.
Choose this operation when: no matching environment exists yet and one needs to be provisioned.

### Fabric 247 — Items_UpdateEnvironment

This sibling changes an existing environment's display name or description rather than creating a new environment.

Choose Fabric 247 when: an existing environment's properties need to change.
Choose this operation when: a new environment needs to be provisioned from scratch.

### Fabric 245 — Items_DeleteEnvironment

This sibling removes an existing environment rather than creating a new one.

Choose Fabric 245 when: an existing environment needs to be removed.
Choose this operation when: a new environment needs to be added to a workspace.

### Fabric 248 — Items_GetEnvironmentDefinition

This sibling retrieves an existing environment's code/definition content rather than creating a new environment.

Choose Fabric 248 when: the definition of an already-existing environment needs to be read.
Choose this operation when: the environment doesn't exist yet and needs to be created, optionally with an initial definition.

### Fabric 270 — Items_UpdateEnvironmentDefinition

This sibling replaces an existing environment's code/definition content rather than creating a new environment.

Choose Fabric 270 when: an existing environment's staged definition needs to be overwritten.
Choose this operation when: the environment itself doesn't exist yet.

### Fabric 264 — Items_PublishEnvironment

This sibling publishes an existing environment's staged changes to make them live, rather than creating a new environment.

Choose Fabric 264 when: an existing environment's pending changes need to go live.
Choose this operation when: no environment exists yet to publish.

### Fabric 265 — Items_Publish_Environment_(beta)

This sibling is the beta variant of publishing an existing environment's staged changes, invoked with `?beta=true`, rather than creating a new environment.

Choose Fabric 265 when: an integration still calling the deprecated beta publish contract needs to trigger a publish on an existing environment.
Choose this operation when: no environment exists yet and one needs to be created.

### Fabric 254 — Items_CancelPublishEnvironment

This sibling cancels an in-progress publish on an existing environment rather than creating a new one.

Choose Fabric 254 when: a running publish on an existing environment needs to be stopped.
Choose this operation when: the task is provisioning a brand-new environment, not managing publishes.
