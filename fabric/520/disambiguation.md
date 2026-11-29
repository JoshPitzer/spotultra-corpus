---
plane: Fabric
spotultra_id: "520"
operation_id: OneLakeLifecyclePolicy_ExportPolicy
capability: onelake/lifecycle-policy/export
method: POST
path: /v1/workspaces/{workspaceId}/onelake/lifecycle/exportPolicy
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 520 — OneLakeLifecyclePolicy_ExportPolicy

## Commonly confused with

### Fabric 521 — OneLakeLifecyclePolicy_ImportPolicy

This sibling creates or completely replaces the workspace's lifecycle policy — a full write that requires the entire policy to be resubmitted, including sending an empty rules array to delete the existing policy — rather than reading the current one out.

Choose Fabric 521 when: you need to create, replace, or delete the lifecycle policy for a workspace.
Choose this operation when: you only need to view the lifecycle policy currently in effect, without changing anything.
