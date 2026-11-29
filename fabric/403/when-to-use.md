---
plane: Fabric
spotultra_id: "403"
operation_id: Items_ListKQLQuerysets
capability: kql/kql-queryset/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlQuerysets
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 403 — Items_ListKQLQuerysets

## Use this when

- You want to see every KQL queryset saved in a particular Fabric workspace.
- You need to find a KQL queryset's id so you can retrieve, update, or delete it in a later step, and you only know its display name.
- You're auditing a workspace and need a complete inventory of the KQL querysets it holds, including ones in nested folders.
- You want to check whether a specific folder in a workspace contains any KQL querysets, without scanning the entire workspace.
- You're building a picker or listing view that shows a user the KQL querysets available in a workspace they can access.
- You need to page through a large number of KQL querysets in a workspace using a continuation token.
- You want to see which sensitivity label or tags have been applied to the KQL querysets in a workspace.
