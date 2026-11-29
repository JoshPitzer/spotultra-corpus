---
plane: Fabric
spotultra_id: "24"
operation_id: Connections_GetConnectionRoleAssignment
capability: user-access/connection-role-assignments/get
method: GET
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 24 — Connections_GetConnectionRoleAssignment

## Use this when

- I already know the exact role assignment ID and just need to confirm what role it currently grants.
- I want to double-check a specific person's role on a connection right after granting or changing it, using the assignment ID I already have.
- I need to verify one particular assignment's details before deciding whether to update or remove it.
- A support ticket references a specific connection role assignment ID, and I need to look up exactly what it grants.
- I'm confirming that one specific principal still holds the role it was originally given on a connection.
