---
plane: Fabric
spotultra_id: "343"
operation_id: Items_ListItems
capability: fabric-items/item/list
method: GET
path: /v1/workspaces/{workspaceId}/items
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 343 — Items_ListItems

## 1. Auditing everything inside a workspace

A workspace owner wants a complete picture of what's inside a workspace before a cleanup or migration effort. They call this operation, paging through results as needed, to get every item's name, type, and folder location in one pass.

## 2. Finding all items of one type for a picker or report

A person building a selection list needs to know which Lakehouses, or which semantic models, exist in a given workspace so they can be offered as choices. Filtering by `type` returns just the matching items instead of everything in the workspace.

## 3. Checking which items still depend on a personal identity

Someone preparing to move items off individual user ownership wants to see, across a whole workspace, which items already carry a service-principal or managed-identity default identity and which still rely on a person. Requesting the list with the default-identity include option surfaces that in a single call.
