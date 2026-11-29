---
plane: Graph
spotultra_id: "2"
operation_id: Graph_ListGroups
capability: directory/principals/list-groups
method: GET
path: /v1.0/groups
host: graph.microsoft.com
is_write: false
document: disambiguation
---

# Graph 2 — Graph_ListGroups

## Commonly confused with

### Graph 1 — Graph_ListUsers

Lists users, not groups.

Choose Graph 1 when: the principal is a person.
Choose this operation when: the principal is a security group or a Microsoft 365 group.

### Graph 3 — Graph_ListServicePrincipals

Lists service principals, not groups.

Choose Graph 3 when: the principal is an app or a service principal.
Choose this operation when: the principal is a group.
