---
plane: Fabric
spotultra_id: "834"
operation_id: OneLakeSettings_ModifyAccessTimeTracking
capability: onelake/settings/modify-access-time-tracking
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyAccessTimeTracking
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 834 — OneLakeSettings_ModifyAccessTimeTracking

## 1. Finding stale files

A data platform team wants to know which OneLake files have not been touched for months. A workspace admin calls this operation with `status` `Enabled`, confirms it with fabric/523, and from then on file reads and writes update each file's last access time.

## 2. Preparing for tiering

Before setting the workspace's default OneLake tier with fabric/524, an admin enables access time tracking with this operation so later decisions about cooler tiers can rely on when files were last used.

## 3. Turning tracking off

After a storage review is finished, an admin calls this operation with `status` `Disabled`; the change applies at once and file access no longer updates the timestamp.
