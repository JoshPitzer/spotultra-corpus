---
plane: Fabric
spotultra_id: "152"
operation_id: Workspaces_ApplyWorkspaceTags
capability: tags/workspace-tags/apply
method: POST
path: /v1/workspaces/{workspaceId}/applyTags
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 152 — Workspaces_ApplyWorkspaceTags

## Commonly confused with

### Fabric 634 — Workspaces_UnapplyWorkspaceTags

This sibling removes tags from this workspace rather than applying them. Notably, per its own documentation, unapplying workspace tags requires the caller to be a Fabric administrator or to authenticate using a service principal, with the tenant-wide `Tenant.ReadWrite.All` scope — a stricter permission requirement than this operation's workspace-admin role and `Workspace.ReadWrite.All` scope, even though both operate on the same `/v1/workspaces/{workspaceId}` resource.

Choose Fabric 634 when: the goal is to remove tags that are currently applied to a workspace, which requires Fabric-administrator or service-principal authentication.
Choose this operation when: the goal is to attach existing tags to a workspace, which only requires admin permissions on that specific workspace.

### Fabric 352 — Tags_ApplyTags

This sibling applies tags to a single item within a workspace, not to the workspace itself, and is a separate operation defined in a different action file (`item-tags.json`) from this one (`workspace-tags.json`).

Choose Fabric 352 when: the tags need to label one specific item (a notebook, lakehouse, report, etc.), and the caller has contributor-or-higher access to the workspace containing it.
Choose this operation when: the tags need to label the workspace itself, and the caller has admin permissions on that workspace.
