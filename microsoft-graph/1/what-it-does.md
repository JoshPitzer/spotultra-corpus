---
plane: Graph
spotultra_id: "1"
operation_id: Graph_ListUsers
capability: directory/principals/list-users
method: GET
path: /v1.0/users
host: graph.microsoft.com
is_write: false
document: what-it-does
---

# Graph 1 — Graph_ListUsers

## Operation

GET `/v1.0/users` — Graph plane, `graph.microsoft.com`.

## What it does

This operation lists the users of the signed-in user's Microsoft Entra directory, so that a person named by sign-in name, mail address or display name can be found and the user's object ID read. It is a read: nothing in the directory changes. Fabric and Power BI operations that take a principal only as an object ID (`principal.id`) take the `id` this list returns.

## What it returns or changes

Each user is returned with four properties: `id` (the object ID), `displayName`, `userPrincipalName` (the sign-in name) and `mail`. The contract asks for these four only, through a fixed `$select`. The list is paged: a page carries `@odata.nextLink` while more users remain.

## Who can call it and at what scope

The call is made as the signed-in user and returns what that user may read in the directory. The least privileged delegated permission is `User.ReadBasic.All`; it reads basic profiles only. A signed-in guest cannot call it.

## Limitations

A guest's sign-in name in the tenant is not the mail address the guest is known by, so a guest is found by `mail`. Display names are not unique. An equality `$filter` on `userPrincipalName`, `mail` or `displayName` narrows the list at the service; without one the whole directory is returned page by page.
