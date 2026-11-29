---
plane: Fabric
spotultra_id: "810"
operation_id: PolicySets_Activate
capability: policy-sets/admin-policy-sets/activate
method: POST
path: /v1/admin/workspaces/{workspaceId}/policySets/{policySetId}/activate
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 810 — PolicySets_Activate

## Use this when

- I'm a Fabric administrator and have built a tenant-scope policy set that should now take effect.
- I want to swap the active tenant policy set for a new one in a single call.
- I'm rolling out tenant-wide item creation or workspace settings editing rules.
- A previously deactivated tenant policy set needs to be turned back on.
