---
plane: Fabric
spotultra_id: "352"
operation_id: Tags_ApplyTags
capability: tags/item-tags/apply
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/applyTags
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 352 — Tags_ApplyTags

## 1. Labeling a new report by department

An analyst publishes a new report into a workspace and wants it labeled with the "Finance" tag so colleagues can find it by category. With contributor access to the workspace, they call this operation with the report's item ID and the Finance tag's ID to attach the label.

## 2. Applying governance tags during item creation automation

A pipeline running under a service principal creates notebooks and lakehouses as part of an onboarding process and needs each new item tagged with the owning team's tag right after creation. The automation calls this operation for each new item, passing the relevant tag IDs.

## 3. Bulk-labeling an existing item with multiple classifications

A workspace contributor wants a single semantic model tagged with both "Marketing Q1" and "Root" domain tags at once, rather than making separate calls per tag. Supplying both tag IDs in the same `tags` array applies them to the item in one request.
