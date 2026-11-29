---
plane: Fabric
spotultra_id: "521"
operation_id: OneLakeLifecyclePolicy_ImportPolicy
capability: onelake/lifecycle-policy/import
method: POST
path: /v1/workspaces/{workspaceId}/onelake/lifecycle/importPolicy
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 521 — OneLakeLifecyclePolicy_ImportPolicy

## Commonly confused with

### Fabric 520 — OneLakeLifecyclePolicy_ExportPolicy

This sibling only reads out the current lifecycle policy configuration for a workspace — it takes no request body and changes nothing — rather than creating, replacing, or deleting the policy.

Choose Fabric 520 when: you just need to see the lifecycle policy currently in effect for a workspace.
Choose this operation when: you need to create, fully replace, or delete a workspace's lifecycle policy.
