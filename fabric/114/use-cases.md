---
plane: Fabric
spotultra_id: "114"
operation_id: Workspaces_UpdateWorkspace
capability: workspaces-folders/workspaces/update
method: PATCH
path: /v1/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 114 — Workspaces_UpdateWorkspace

## 1. Renaming a workspace after a team reorganization

A team that owns a Fabric workspace gets a new name, and the workspace name still reflects the old one. A workspace admin wants the workspace's display name to match the team's current name so people can find it without confusion. This operation updates the display name in place, without recreating the workspace or moving any of its content.

## 2. Documenting what a workspace is for

A workspace was created without a description, and new members joining the team don't know its purpose at a glance. A workspace admin wants to add a clear description explaining what the workspace contains and who it's for. This operation sets the description field so it shows up wherever the workspace's details are viewed.

## 3. Cleaning up naming and documentation together

During a workspace audit, an admin finds a workspace with an outdated name and an out-of-date description. Rather than making two separate changes, they want to update both the display name and the description in a single request. This operation accepts both fields together, applying whichever ones are included in the request body.
