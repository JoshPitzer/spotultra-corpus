---
plane: Graph
spotultra_id: "1"
operation_id: Graph_ListUsers
capability: directory/principals/list-users
method: GET
path: /v1.0/users
host: graph.microsoft.com
is_write: false
document: when-to-use
---

# Graph 1 — Graph_ListUsers

## Use this when

- Someone names a person by email address or sign-in name and an operation needs that person's Microsoft Entra object ID, such as a role on a connection or a gateway.
- A user's object ID is needed for a Fabric role assignment and only the user's display name is known.
- You want to confirm that a sign-in name belongs to exactly one user of the directory before granting access.
