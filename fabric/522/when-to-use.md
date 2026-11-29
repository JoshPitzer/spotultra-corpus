---
plane: Fabric
spotultra_id: "522"
operation_id: OneLakeShortcuts_ResetShortcutCache
capability: onelake/shortcut-cache/reset
method: POST
path: /v1/workspaces/{workspaceId}/onelake/resetShortcutCache
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 522 — OneLakeShortcuts_ResetShortcutCache

## Use this when

- Data at the far end of a shortcut has changed, but reads through the shortcut in this workspace still seem to return stale, cached content.
- You want to force the next read through any shortcut in a workspace to fetch fresh data from the source instead of a cached copy.
- You're troubleshooting inconsistent read results from shortcut-based data and want to rule out stale caching as the cause.
- You've just updated or repointed data behind a shortcut and want the workspace to stop serving previously cached files from before the change.
- You need to clear cached shortcut file contents as a workspace-wide maintenance step, without touching the shortcuts' own definitions.
