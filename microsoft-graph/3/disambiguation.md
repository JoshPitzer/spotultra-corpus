---
plane: Graph
spotultra_id: "3"
operation_id: Graph_ListServicePrincipals
capability: directory/principals/list-service-principals
method: GET
path: /v1.0/servicePrincipals
host: graph.microsoft.com
is_write: false
document: disambiguation
---

# Graph 3 — Graph_ListServicePrincipals

## Commonly confused with

### Graph 1 — Graph_ListUsers

Lists users, not service principals.

Choose Graph 1 when: the principal is a person.
Choose this operation when: the principal is an app or a service principal.

### Graph 2 — Graph_ListGroups

Lists groups, not service principals.

Choose Graph 2 when: the principal is a group.
Choose this operation when: the principal is an app or a service principal.
