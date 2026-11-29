---
plane: Fabric
spotultra_id: "352"
operation_id: Tags_ApplyTags
capability: tags/item-tags/apply
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/applyTags
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 352 — Tags_ApplyTags

## Commonly confused with

### Fabric 382 — Tags_UnapplyTags

This sibling removes tags from an item rather than attaching them.

Choose Fabric 382 when: the goal is to strip one or more tags off an item that currently has them.
Choose this operation when: the goal is to attach one or more existing tags to an item.

### Fabric 152 — Workspaces_ApplyWorkspaceTags

This sibling applies tags to an entire workspace rather than to a single item inside one.

Choose Fabric 152 when: the tags need to label the workspace itself (for example, to classify the whole workspace for governance), and the caller has admin permissions on that workspace.
Choose this operation when: the tags need to label one specific item (a notebook, lakehouse, report, etc.) within a workspace, and the caller has contributor-or-higher access to that workspace.
