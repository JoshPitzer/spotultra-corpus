---
plane: Fabric
spotultra_id: "382"
operation_id: Tags_UnapplyTags
capability: tags/item-tags/unapply
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/unapplyTags
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 382 — Tags_UnapplyTags

## Commonly confused with

### Fabric 352 — Tags_ApplyTags

This sibling attaches tags to an item rather than removing them.

Choose Fabric 352 when: the goal is to attach one or more existing tags to an item.
Choose this operation when: the goal is to strip one or more tags off an item that currently has them.

### Fabric 634 — Workspaces_UnapplyWorkspaceTags

This sibling removes tags from an entire workspace rather than from a single item inside one.

Choose Fabric 634 when: the tags need to come off the workspace itself, which (per its own documentation) requires the caller to be a Fabric administrator or to authenticate using a service principal, and the Tenant.ReadWrite.All delegated scope.
Choose this operation when: the tags need to come off one specific item within a workspace, and the caller has contributor-or-higher access to that workspace.
