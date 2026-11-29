---
plane: Fabric
spotultra_id: "25"
operation_id: Connections_UpdateConnectionRoleAssignment
capability: user-access/connection-role-assignments/update
method: PATCH
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 25 — Connections_UpdateConnectionRoleAssignment

## Use this when

- I want to promote someone who already has basic access to a connection so they can also reshare it.
- I need to hand off ownership of a connection to another person while keeping their existing assignment in place.
- I want to reduce a principal's role on a connection from Owner or UserWithReshare down to plain User.
- A service principal's access level on a connection needs to change now that its automation's requirements have grown.
- I need to correct a role that was assigned at the wrong level when the connection was first shared.
