---
plane: Fabric
spotultra_id: "578"
operation_id: Workspaces_GetWorkspaceRoleAssignment
capability: user-access/workspace-roles/get
method: GET
path: /v1/workspaces/{workspaceId}/roleAssignments/{workspaceRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 578 — Workspaces_GetWorkspaceRoleAssignment

## Use this when

- Someone already knows a specific workspace role assignment's id and wants to confirm exactly which principal it belongs to and what role it grants.
- An automation script has the id of an assignment it just created or is about to change and wants to re-read its current state.
- A support engineer is investigating an access issue and wants to check a single, already-identified assignment's role without pulling the whole workspace's assignment list.
- Someone wants to verify a role assignment's details before deciding whether to update or delete it.
- A person needs to confirm which principal type — user, group, or service principal — a particular assignment id refers to.
