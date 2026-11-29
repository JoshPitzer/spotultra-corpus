---
plane: Fabric
spotultra_id: "244"
operation_id: Items_CreateEnvironment
capability: spark/environment/create
method: POST
path: /v1/workspaces/{workspaceId}/environments
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 244 — Items_CreateEnvironment

## Use this when

- You need to provision a brand-new Spark environment in a workspace.
- You want to create an environment and place it in a specific folder rather than the workspace root.
- You need to create an environment that already has an initial set of Spark libraries and settings defined, in one call.
- You want to apply a sensitivity label to a new environment as it is created.
- You're automating environment setup for a new project or workspace as a service principal or managed identity.
- You need to track a long-running environment provisioning operation to completion before continuing.
