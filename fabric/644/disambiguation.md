---
plane: Fabric
spotultra_id: "644"
operation_id: Workspaces_ListWorkspaceAccessDetails
capability: user-access/access-details/workspace
method: GET
path: /v1/admin/workspaces/{workspaceId}/users
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 644 — Workspaces_ListWorkspaceAccessDetails

## Commonly confused with

### Fabric 384 — Items_ListItemAccessDetails

Lists who has access to one specific item within the workspace, and the exact item-level permissions each principal holds, rather than the workspace as a whole.

Choose Fabric 384 when: the need is to see who has access to one specific, already-identified item within a workspace and its item-level permissions (such as Read, Write, Reshare, Explore, Execute).
Choose this operation when: the need is to see who has access to an entire workspace and what workspace role (Admin, Member, Contributor, Viewer) each principal holds.
