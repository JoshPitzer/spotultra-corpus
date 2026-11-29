---
plane: Fabric
spotultra_id: "809"
operation_id: Connections_AddConnectionRoleAssignment
capability: connections/admin-connections/add-role-assignment
method: POST
path: /v1/admin/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 809 — Connections_AddConnectionRoleAssignment

## Use this when

- A connection's owner has left and I, as Fabric administrator, need to make someone else its owner.
- A connection has no usable owner and I need to restore ownership centrally.
- I'm handing a connection over to a service principal that should own it from now on.
- I want to start an ownership transfer that the new owner completes by updating the credentials.
