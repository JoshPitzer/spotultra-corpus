---
plane: Fabric
spotultra_id: "106"
operation_id: Workspaces_ListWorkspaces
capability: workspaces-folders/workspaces/list
method: GET
path: /v1/workspaces
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 106 — Workspaces_ListWorkspaces

## 1. Finding a workspace id to work with

A person building an automation against Fabric knows a workspace by its display name but needs its id to call other APIs against it. Listing the workspaces they can access lets them find the matching entry and pick out its id, without needing any administrator privilege.

## 2. Building a workspace picker

An application wants to show a signed-in user a dropdown of the Fabric workspaces they belong to, so they can choose which one to open or work in. Listing the caller's accessible workspaces gives exactly that set, scoped to what the user is actually permitted to see.

## 3. Filtering to workspaces where you're an admin

Someone managing several Fabric workspaces wants to see only the ones where they hold the Admin role, to know which workspaces they can fully administer. Requesting the list with the roles filter set to Admin returns exactly that subset.
