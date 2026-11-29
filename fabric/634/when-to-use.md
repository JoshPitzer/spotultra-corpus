---
plane: Fabric
spotultra_id: "634"
operation_id: Workspaces_UnapplyWorkspaceTags
capability: tags/workspace-tags/unapply
method: POST
path: /v1/workspaces/{workspaceId}/unapplyTags
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 634 — Workspaces_UnapplyWorkspaceTags

## Use this when

- You need to remove one or more tags that were previously applied to an entire workspace, not to a single item inside it.
- A workspace's classification changed and old tags no longer apply and need to come off the workspace itself.
- You're cleaning up workspace-level tags without deleting the tags, since they're still used on other workspaces or items.
- You're authenticated as a Fabric administrator or via a service principal with `Tenant.ReadWrite.All` scope, since this operation requires that broader authorization rather than just workspace-admin rights.
- You're comfortable using a Preview API that may change, since workspace tagging is currently in preview and not recommended for production use.
