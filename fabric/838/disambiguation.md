---
plane: Fabric
spotultra_id: "838"
operation_id: Activation_Deactivate
capability: policy-sets/policy-set/deactivate
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/deactivate
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 838 — Activation_Deactivate

## Commonly confused with

### Fabric 811 — PolicySets_Deactivate

The admin deactivate targets the tenant scope and needs a Fabric administrator.

Choose Fabric 811 when: the policy set is active tenant-wide.

### Fabric 837 — Activation_Activate

This activates the policy set on a scope instead.

Choose Fabric 837 when: the policy set should start applying.

### Fabric 741 — Items_DeletePolicySet

This deletes the policy set item; deactivation keeps it.

Choose Fabric 741 when: the policy set should be removed entirely.
