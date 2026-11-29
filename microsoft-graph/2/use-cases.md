---
plane: Graph
spotultra_id: "2"
operation_id: Graph_ListGroups
capability: directory/principals/list-groups
method: GET
path: /v1.0/groups
host: graph.microsoft.com
is_write: false
document: use-cases
---

# Graph 2 — Graph_ListGroups

## 1. Giving a group a workspace role

A workspace owner wants the Finance Analysts group to have the Viewer role. The role assignment takes the group's object ID, so the group is looked up by display name and its `id` is read.

## 2. Two groups with one name

A security group and a Microsoft 365 group carry the same display name. Listing the groups with that name shows both with their mail addresses, so the intended one can be chosen instead of guessed.

## 3. Finding a group by its mail address

A mail-enabled group is known by its address. It is found by `mail`, which is unique, where its display name is not.
