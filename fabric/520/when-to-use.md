---
plane: Fabric
spotultra_id: "520"
operation_id: OneLakeLifecyclePolicy_ExportPolicy
capability: onelake/lifecycle-policy/export
method: POST
path: /v1/workspaces/{workspaceId}/onelake/lifecycle/exportPolicy
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 520 — OneLakeLifecyclePolicy_ExportPolicy

## Use this when

- You want to see exactly what lifecycle (tiering) rules are currently applied to a workspace's OneLake data.
- You need to confirm whether a workspace has a lifecycle policy configured at all before deciding whether to change it.
- You're auditing which rules are enabled, what their filters and prefix matches are, and when the policy was last modified.
- You want to capture the current policy as a backup or baseline before making changes, so you can restore it later with an import.
- You're troubleshooting unexpected storage-tier changes on OneLake files and need to check the rules that could be causing them.
- You need the current policy's exact JSON shape to use as a starting point for editing before re-importing it.
