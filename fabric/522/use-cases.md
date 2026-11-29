---
plane: Fabric
spotultra_id: "522"
operation_id: OneLakeShortcuts_ResetShortcutCache
capability: onelake/shortcut-cache/reset
method: POST
path: /v1/workspaces/{workspaceId}/onelake/resetShortcutCache
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 522 — OneLakeShortcuts_ResetShortcutCache

## 1. Forcing fresh reads after source data changes

A shortcut in a workspace points at an external data lake, and the source files were recently overwritten. Reports built on the shortcut still show old values because OneLake had cached the earlier reads. The team calls this operation to clear the cache so the next read pulls the updated files.

## 2. Ruling out stale caching during a data discrepancy investigation

An analyst sees numbers through a shortcut that don't match the known-current source data. Before escalating, they reset the workspace's shortcut cache to eliminate cached staleness as a possible explanation and re-check the numbers.

## 3. Cleaning up after repointing a shortcut's target

An engineer updates the underlying location a shortcut refers to and wants to be sure no previously cached files from the old target linger and get served by mistake. They reset the shortcut cache for the workspace as a cleanup step immediately after the change.
