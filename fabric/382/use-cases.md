---
plane: Fabric
spotultra_id: "382"
operation_id: Tags_UnapplyTags
capability: tags/item-tags/unapply
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/unapplyTags
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 382 — Tags_UnapplyTags

## 1. Correcting a mislabeled report

An analyst notices a report was tagged "Human resources" by mistake and needs that tag removed without affecting any other tags on the report. With contributor access to the workspace, they call this operation with the report's item ID and the incorrect tag's ID to detach it.

## 2. Removing outdated project tags after a project closes

A workspace contributor manages items that were tagged "Marketing Q1" for a now-completed quarter and needs that tag taken off the affected lakehouse and semantic model so the items no longer show up in that quarter's tag filter.

## 3. Automated cleanup of stale classification tags

A pipeline running under a service principal periodically reviews items and removes classification tags that are no longer valid for that item type, calling this operation with each item's ID and the stale tag IDs to detach.
