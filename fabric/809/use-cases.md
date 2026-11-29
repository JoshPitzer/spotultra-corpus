---
plane: Fabric
spotultra_id: "809"
operation_id: Connections_AddConnectionRoleAssignment
capability: connections/admin-connections/add-role-assignment
method: POST
path: /v1/admin/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 809 — Connections_AddConnectionRoleAssignment

## 1. Replacing a departed owner

An admin lists the connection's assignments with fabric/747, sees the only owner has left, and adds a colleague as `Owner` with fabric/809. The colleague then updates the connection credentials with fabric/20, and the admin confirms the role is `Owner` with fabric/748.

## 2. Handing a connection to a service principal

A team moves a pipeline to automation. An admin adds the service principal as owner with fabric/809, and the principal completes the transfer by updating the credentials with fabric/20.

## 3. Recovering an orphaned connection found in an audit

An admin finds a connection in the fabric/745 list with no owner in fabric/747, and adds an owner with fabric/809 so it can be maintained again.
