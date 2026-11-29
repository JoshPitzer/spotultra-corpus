---
plane: Fabric
spotultra_id: "384"
operation_id: Items_ListItemAccessDetails
capability: user-access/access-details/item
method: GET
path: /v1/admin/workspaces/{workspaceId}/items/{itemId}/users
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 384 — Items_ListItemAccessDetails

## Commonly confused with

### Fabric 644 — Workspaces_ListWorkspaceAccessDetails

Lists who has access to the whole workspace and their workspace-level role, rather than the users and permissions on one specific item within it.

Choose Fabric 644 when: the need is to see who has access to an entire workspace and what workspace role (Admin, Member, Contributor, Viewer) each principal holds.
Choose this operation when: the need is to see who has access to one specific, already-identified item within a workspace and the exact item-level permissions (such as Read, Write, Reshare, Explore, Execute) each principal holds on it.
