---
plane: PowerBI
spotultra_id: "132"
operation_id: Groups_GetGroups
capability: workspaces-folders/workspaces/list
method: GET
path: /v1.0/myorg/groups
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 132 — Groups_GetGroups

## 1. Looking up a workspace id by name

A person integrating with Power BI knows a workspace by its display name but needs its id for further API calls. Listing the workspaces they can access, optionally filtered by name, lets them find the matching entry and read off its id.

## 2. Checking which workspaces are on dedicated capacity

Someone managing Power BI content wants to know which of their workspaces run on a dedicated capacity, and which capacity or storage format each uses. Listing their accessible workspaces surfaces the capacity id and storage format for each one that qualifies.

## 3. Enumerating workspaces for a service principal integration

An application authenticates as a service principal profile and needs to discover which Power BI workspaces it has been granted access to before acting on any of them. Calling this operation returns exactly that caller-scoped set.
