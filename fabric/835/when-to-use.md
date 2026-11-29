---
plane: Fabric
spotultra_id: "835"
operation_id: OneLakeSettings_ModifyFileSoftDelete
capability: onelake/settings/modify-file-soft-delete
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyFileSoftDelete
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 835 — OneLakeSettings_ModifyFileSoftDelete

## Use this when

- I want accidentally deleted OneLake files in a workspace to be recoverable for a set number of days.
- I need to change how long deleted files are retained in a workspace.
- I want deleted files removed immediately with no retention period.
- I am applying a standard data-protection policy to many workspaces.
