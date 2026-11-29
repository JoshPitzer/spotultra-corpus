---
plane: Fabric
spotultra_id: "152"
operation_id: Workspaces_ApplyWorkspaceTags
capability: tags/workspace-tags/apply
method: POST
path: /v1/workspaces/{workspaceId}/applyTags
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 152 — Workspaces_ApplyWorkspaceTags

## Use this when

- You need to label an entire workspace with one or more existing tags, for example to classify it by department or purpose.
- You have admin permissions on the workspace and want to tag the workspace itself, not just an individual item inside it.
- You want a batch of tag IDs applied to a workspace in one call, rather than applying each one separately.
- You're organizing workspaces tenant-wide by tag so they can be filtered or grouped by classification.
- You're comfortable using a Preview API that may change, since workspace tagging is currently in preview and not recommended for production use.
