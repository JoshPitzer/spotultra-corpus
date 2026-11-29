---
plane: Fabric
spotultra_id: "21"
operation_id: Connections_ListConnectionRoleAssignments
capability: user-access/connection-role-assignments/list
method: GET
path: /v1/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 21 — Connections_ListConnectionRoleAssignments

## Use this when

- I want to see everyone — every user, group, and service principal — who currently has access to a specific data connection.
- I need to check what role a particular person or service principal holds on a connection before deciding what to change.
- I'm auditing a connection to confirm nobody unexpected has been granted owner or resharing rights.
- I need to find the role assignment ID for a principal on a connection so I can update or remove it later.
- I want to confirm that a recently granted permission on a connection actually took effect.
- I'm reviewing a connection before an access review and need the complete, current list of who can use, reshare, or own it.
