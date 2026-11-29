---
plane: Fabric
spotultra_id: "521"
operation_id: OneLakeLifecyclePolicy_ImportPolicy
capability: onelake/lifecycle-policy/import
method: POST
path: /v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 521 — OneLakeLifecyclePolicy_ImportPolicy

## Use this when

- You want to set up automatic tiering for a workspace's OneLake data for the first time, such as moving cold files to a cheaper storage tier after a period of inactivity.
- You need to replace an existing lifecycle policy with a revised set of rules, for example changing how many days must pass before a rule applies.
- You want to scope a tiering rule to a specific item, such as a particular lakehouse's Files folder, using a `prefixMatch` value.
- You need a rule that applies specifically to diagnostic events routed to the workspace, using the `*/diagnosticLogs` prefix match.
- You want to remove a workspace's lifecycle policy entirely, by submitting an empty rules array.
- You're restoring a previously exported policy after testing changes, and need to write the full policy back in one call.
