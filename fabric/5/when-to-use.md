---
plane: Fabric
spotultra_id: "5"
operation_id: Tenants_DeleteCapacityTenantSettingOverride
capability: tenant-settings/delegated-overrides/delete-capacity-override
method: DELETE
path: /v1/admin/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 5 — Tenants_DeleteCapacityTenantSettingOverride

## Use this when

- As a Fabric administrator, you need to remove a capacity-level override so that capacity reverts to the tenant-wide default for a given setting.
- A capacity is being decommissioned or reassigned and its custom setting overrides should no longer apply.
- A previous capacity-level override was misconfigured or is no longer needed, and you want it cleared entirely rather than adjusted.
- You're cleaning up delegation drift by removing overrides on capacities that shouldn't have deviated from tenant policy in the first place.
- A service principal running a remediation workflow needs to delete a specific capacity's setting override as part of an automated policy-enforcement step.
