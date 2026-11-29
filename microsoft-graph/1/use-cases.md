---
plane: Graph
spotultra_id: "1"
operation_id: Graph_ListUsers
capability: directory/principals/list-users
method: GET
path: /v1.0/users
host: graph.microsoft.com
is_write: false
document: use-cases
---

# Graph 1 — Graph_ListUsers

## 1. Finding the object ID behind an email address

A connection owner wants to give a colleague a role on a shared connection. The role assignment takes the colleague's object ID, and the owner knows only the email address, so the user is looked up by sign-in name or mail and the `id` is read.

## 2. Telling a guest from a member

A workspace admin adds an external collaborator. The guest's sign-in name carries the external marker and differs from the address the guest uses, so the user is found by `mail`.

## 3. Checking a display name that several people share

Two people in the directory have the same display name. Listing the users with that name shows both, with their sign-in names, so the right one can be chosen.
