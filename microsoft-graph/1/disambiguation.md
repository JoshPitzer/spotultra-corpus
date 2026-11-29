---
plane: Graph
spotultra_id: "1"
operation_id: Graph_ListUsers
capability: directory/principals/list-users
method: GET
path: /v1.0/users
host: graph.microsoft.com
is_write: false
document: disambiguation
---

# Graph 1 — Graph_ListUsers

## Commonly confused with

### Graph 2 — Graph_ListGroups

Lists groups, not users.

Choose Graph 2 when: the principal is a security group or a Microsoft 365 group.
Choose this operation when: the principal is a person.

### Graph 3 — Graph_ListServicePrincipals

Lists service principals, not users.

Choose Graph 3 when: the principal is an app or a service principal.
Choose this operation when: the principal is a person.
