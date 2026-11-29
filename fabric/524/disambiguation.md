---
plane: Fabric
spotultra_id: "524"
operation_id: OneLakeSettings_ModifyDefaultTier
capability: onelake/settings/modify-default-tier
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyDefaultTier
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 524 — OneLakeSettings_ModifyDefaultTier

## Commonly confused with

### Fabric 523 — OneLakeSettings_GetSettings

This sibling reads all current OneLake settings (including the default tier) rather than changing the tier.

Choose Fabric 523 when: you only need to see what the current default tier (and the rest of the OneLake settings) already is.
Choose this operation when: you need to actually set or change the default access tier.

### Fabric 525 — OneLakeSettings_ModifyDiagnostics

This sibling changes diagnostic logging settings — enabling, disabling, or redirecting log destination — a different setting than the default storage tier.

Choose Fabric 525 when: you need to enable, disable, or redirect OneLake diagnostic logging for the workspace.
Choose this operation when: you need to change the workspace's default storage access tier, not its diagnostic logging.

### Fabric 526 — OneLakeSettings_ModifyImmutabilityPolicy

This sibling changes the immutability (WORM-style) retention policy on diagnostic logs, a different setting than the default storage tier.

Choose Fabric 526 when: you need to set or update a retention-day immutability lock on a workspace's diagnostic logs.
Choose this operation when: you need to change the workspace's default storage access tier, not a retention lock.
