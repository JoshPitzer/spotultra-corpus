---
plane: Fabric
spotultra_id: "811"
operation_id: PolicySets_Deactivate
capability: policy-sets/admin-policy-sets/deactivate
method: POST
path: /v1/admin/workspaces/{workspaceId}/policySets/{policySetId}/deactivate
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 811 — PolicySets_Deactivate

## Use this when

- I'm a Fabric administrator and need tenant-wide policy rules to stop applying.
- A tenant policy set is blocking legitimate work and must be switched off while it is fixed.
- I want to retire a tenant policy set before deleting it.
