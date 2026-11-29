---
plane: Fabric
spotultra_id: "458"
operation_id: Items_CreateMirroredDatabase
capability: mirroring/mirrored-database/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 458 — Items_CreateMirroredDatabase

## Use this when

- I want to set up mirroring of an external database into a workspace's OneLake for the first time.
- I have a mirroring definition ready and want to provision a new mirrored database item with it in one step.
- I need the new mirrored database placed in a specific folder rather than the workspace root.
- I want to apply a sensitivity label to a mirrored database at the moment it's created.
- I'm provisioning a mirrored database as part of setting up a new data source in a workspace.
- I need to give the new mirrored database a specific display name and description as it's created.
