---
plane: Graph
spotultra_id: "2"
operation_id: Graph_ListGroups
capability: directory/principals/list-groups
method: GET
path: /v1.0/groups
host: graph.microsoft.com
is_write: false
document: what-it-does
---

# Graph 2 — Graph_ListGroups

## Operation

GET `/v1.0/groups` — Graph plane, `graph.microsoft.com`.

## What it does

This operation lists the groups of the signed-in user's Microsoft Entra directory, so that a group named by its display name or mail address can be found and the group's object ID read. It is a read: nothing in the directory changes. Fabric and Power BI operations that take a principal only as an object ID (`principal.id`) take the `id` this list returns.

## What it returns or changes

Each group is returned with three properties: `id` (the object ID), `displayName` and `mail`. The contract asks for these three only, through a fixed `$select`. The list is paged: a page carries `@odata.nextLink` while more groups remain.

## Who can call it and at what scope

The call is made as the signed-in user and returns the groups that user may read. `GroupMember.Read.All` is the delegated permission this corpus names for it; an administrator must consent to it.

## Limitations

Display names are not unique: several groups can carry the same name, and then the group must be told apart by its mail address or object ID. Dynamic distribution groups are not listed. An equality `$filter` on `displayName` or `mail` narrows the list at the service; without one every group is returned page by page.
