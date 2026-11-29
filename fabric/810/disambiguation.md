---
plane: Fabric
spotultra_id: "810"
operation_id: PolicySets_Activate
capability: policy-sets/admin-policy-sets/activate
method: POST
path: /v1/admin/workspaces/{workspaceId}/policySets/{policySetId}/activate
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 810 — PolicySets_Activate

## Commonly confused with

### Fabric 837 — Activation_Activate

The non-admin activate works from the policy set's permissions and takes a scope in the body; its permission rules are given for the Capacity scope, where the caller must be capacity admin. The admin activate targets the tenant scope.

Choose Fabric 837 when: you are activating the policy set on a capacity.

### Fabric 811 — PolicySets_Deactivate

The admin deactivate removes the policy set from the tenant scope instead of activating it.

Choose Fabric 811 when: the tenant policy set should stop applying.

### Fabric 749 — PolicySets_Get_Active_(beta)

This reads which policy set is active on the tenant without changing anything.

Choose Fabric 749 when: you only need to check what is active.
