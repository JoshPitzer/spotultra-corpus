---
plane: Fabric
spotultra_id: "21"
operation_id: Connections_ListConnectionRoleAssignments
capability: user-access/connection-role-assignments/list
method: GET
path: /v1/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 21 — Connections_ListConnectionRoleAssignments

## 1. Auditing who can use a shared connection

A team lead who owns a shared data connection wants to confirm exactly who can use it before a compliance review. Listing the connection's role assignments shows every user, group, and service principal currently holding User, UserWithReshare, or Owner rights, giving a complete and current picture in one call.

## 2. Finding an assignment ID before making a change

An administrator needs to change or remove a specific person's access to a connection but only knows the person's name, not the internal role assignment ID. Listing the connection's role assignments surfaces the matching principal and its assignment ID, which is needed to target the update or removal correctly.

## 3. Confirming a new grant took effect

After asking someone else to add a coworker to a connection, a user wants to verify the grant actually happened. Listing the role assignments on the connection confirms whether the coworker now appears with the expected role.
