---
plane: Fabric
spotultra_id: "521"
operation_id: OneLakeLifecyclePolicy_ImportPolicy
capability: onelake/lifecycle-policy/import
method: POST
path: /v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 521 — OneLakeLifecyclePolicy_ImportPolicy

## 1. Setting up cost-saving tiering for a new workspace

A platform team wants a newly created workspace's rarely-accessed OneLake files to automatically move to a cooler storage tier after 30 days without access. They submit a policy with a `tierToCool` rule scoped to block blobs to establish this behavior.

## 2. Scoping a rule to one lakehouse's Files folder

A data owner wants tiering to apply only to a specific lakehouse's `Files/data` path rather than the whole workspace. They import a policy whose rule uses a `prefixMatch` beginning with that lakehouse's item name to scope the rule precisely.

## 3. Removing a lifecycle policy that is no longer needed

After a workspace's usage pattern changes, an admin decides automatic tiering is no longer appropriate and wants to turn it off entirely. They call this operation with an empty `rules` array to delete the existing policy.
