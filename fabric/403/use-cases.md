---
plane: Fabric
spotultra_id: "403"
operation_id: Items_ListKQLQuerysets
capability: kql/kql-queryset/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlQuerysets
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 403 — Items_ListKQLQuerysets

## 1. Finding a KQL queryset's id before acting on it

A person knows a KQL queryset by its display name but needs its id to retrieve, update, or delete it through another operation. Listing the KQL querysets in the workspace lets them find the matching entry and read off its id.

## 2. Taking inventory of a workspace's saved queries

Someone reviewing a workspace wants a complete picture of the KQL querysets it holds, including ones tucked away in nested folders, so they can see what analysis has already been saved there. Listing the workspace's KQL querysets, with nested folders included by default, gives that full inventory in one call.

## 3. Building a KQL queryset picker for a workspace

An application wants to show a signed-in user the KQL querysets available in a workspace they belong to, so they can choose one to open. Listing the workspace's KQL querysets returns exactly that set, scoped to the workspace the user is working in.
