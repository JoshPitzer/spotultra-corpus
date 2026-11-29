---
plane: Fabric
spotultra_id: "526"
operation_id: OneLakeSettings_ModifyImmutabilityPolicy
capability: onelake/settings/modify-immutability-policy
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 526 — OneLakeSettings_ModifyImmutabilityPolicy

## Commonly confused with

### Fabric 523 — OneLakeSettings_GetSettings

This sibling reads all current OneLake settings (including the immutability policy) rather than changing it.

Choose Fabric 523 when: you only need to see whether an immutability policy exists and what retention period it currently enforces.
Choose this operation when: you need to actually create or update the retention-day immutability lock.

### Fabric 524 — OneLakeSettings_ModifyDefaultTier

This sibling changes the default storage tier, a different setting than immutability.

Choose Fabric 524 when: you need to change which OneLake access tier (Hot, Cool, Cold) untiered files default to.
Choose this operation when: you need to lock the retention period of diagnostic logs, not change a storage tier.

### Fabric 525 — OneLakeSettings_ModifyDiagnostics

This sibling changes diagnostic logging settings — enabling, disabling, or redirecting log destination — a different setting than immutability.

Choose Fabric 525 when: you need to turn diagnostic logging on or off, or change which lakehouse it writes to.
Choose this operation when: diagnostic logging with a retention period is already in place and you need to set or extend the immutability lock on it.
