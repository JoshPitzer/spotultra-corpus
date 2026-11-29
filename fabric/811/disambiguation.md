---
plane: Fabric
spotultra_id: "811"
operation_id: PolicySets_Deactivate
capability: policy-sets/admin-policy-sets/deactivate
method: POST
path: /v1/admin/workspaces/{workspaceId}/policySets/{policySetId}/deactivate
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 811 — PolicySets_Deactivate

## Commonly confused with

### Fabric 838 — Activation_Deactivate

The non-admin deactivate works from the policy set's permissions with a scope in the body; its permission rules are given for the Capacity scope. The admin deactivate targets the tenant scope.

Choose Fabric 838 when: the policy set is active on a capacity.

### Fabric 810 — PolicySets_Activate

The admin activate turns a tenant policy set on rather than off.

Choose Fabric 810 when: the tenant policy set should start applying.

### Fabric 741 — Items_DeletePolicySet

This deletes the policy set item itself; deactivation keeps the item.

Choose Fabric 741 when: the policy set should be removed entirely.
