---
plane: Fabric
spotultra_id: "837"
operation_id: Activation_Activate
capability: policy-sets/policy-set/activate
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/activate
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 837 — Activation_Activate

## Commonly confused with

### Fabric 810 — PolicySets_Activate

The admin activate targets the tenant scope and needs a Fabric administrator.

Choose Fabric 810 when: the policy set should apply tenant-wide.

### Fabric 838 — Activation_Deactivate

This deactivates the policy set from a scope instead.

Choose Fabric 838 when: the policy set should stop applying.

### Fabric 751 — Activation_GetActiveForCapacity

This reads which policy set is active on a capacity.

Choose Fabric 751 when: you only need to check what is active.
