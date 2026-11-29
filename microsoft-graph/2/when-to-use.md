---
plane: Graph
spotultra_id: "2"
operation_id: Graph_ListGroups
capability: directory/principals/list-groups
method: GET
path: /v1.0/groups
host: graph.microsoft.com
is_write: false
document: when-to-use
---

# Graph 2 — Graph_ListGroups

## Use this when

- Someone names a security group or a Microsoft 365 group and an operation needs the group's Microsoft Entra object ID, such as a workspace role for the group.
- A group's object ID is needed for a role assignment and only its display name is known.
- You want to see whether a group name is carried by more than one group before granting it access.
