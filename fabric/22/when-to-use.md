---
plane: Fabric
spotultra_id: "22"
operation_id: Connections_AddConnectionRoleAssignment
capability: user-access/connection-role-assignments/add
method: POST
path: /v1/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 22 — Connections_AddConnectionRoleAssignment

## Use this when

- I need to give a coworker access to use a shared data connection they don't yet have any role on.
- I want to let a group reshare a connection with other people by granting it the resharing role.
- I need to grant a service principal or managed identity access to a connection so an automated process can use it.
- I want to hand over full ownership of a connection to another user.
- I'm onboarding a new team member and need to add them to the connections their project depends on.
- I need to grant the entire tenant access to a connection that should be broadly usable.
