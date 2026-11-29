---
plane: Fabric
spotultra_id: "634"
operation_id: Workspaces_UnapplyWorkspaceTags
capability: tags/workspace-tags/unapply
method: POST
path: /v1/workspaces/{workspaceId}/unapplyTags
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 634 — Workspaces_UnapplyWorkspaceTags

## Commonly confused with

### Fabric 152 — Workspaces_ApplyWorkspaceTags

This sibling attaches tags to a workspace rather than removing them. Notably, per its own documentation, applying workspace tags only requires admin permissions on the specific workspace and the `Workspace.ReadWrite.All` scope, a looser permission requirement than this operation's Fabric-administrator-or-service-principal requirement and tenant-wide `Tenant.ReadWrite.All` scope, even though both operate on the same `/v1/workspaces/{workspaceId}` resource.

Choose Fabric 152 when: the goal is to attach existing tags to a workspace, which only requires admin permissions on that specific workspace.
Choose this operation when: the goal is to remove tags that are currently applied to a workspace, which requires Fabric-administrator or service-principal authentication and tenant-wide scope.

### Fabric 382 — Tags_UnapplyTags

This sibling removes tags from a single item within a workspace, not from the workspace itself, and is a separate operation defined in a different action file (`item-tags.json`) from this one (`workspace-tags.json`).

Choose Fabric 382 when: the tags need to come off one specific item (a notebook, lakehouse, report, etc.), and the caller has contributor-or-higher access to the workspace containing it.
Choose this operation when: the tags need to come off the workspace itself, and the caller is a Fabric administrator or authenticates using a service principal.
