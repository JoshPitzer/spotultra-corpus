---
plane: Fabric
spotultra_id: "525"
operation_id: OneLakeSettings_ModifyDiagnostics
capability: onelake/settings/modify-diagnostics
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyDiagnostics
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 525 — OneLakeSettings_ModifyDiagnostics

## Commonly confused with

### Fabric 523 — OneLakeSettings_GetSettings

This sibling reads all current OneLake settings (including diagnostics) rather than changing them.

Choose Fabric 523 when: you only need to see whether diagnostics are currently enabled and where they are being sent.
Choose this operation when: you need to actually enable, disable, or redirect diagnostic logging.

### Fabric 524 — OneLakeSettings_ModifyDefaultTier

This sibling changes the default storage tier, a different setting than diagnostics.

Choose Fabric 524 when: you need to change which OneLake access tier (Hot, Cool, Cold) untiered files default to.
Choose this operation when: you need to change diagnostic logging status or destination, not the storage tier.

### Fabric 526 — OneLakeSettings_ModifyImmutabilityPolicy

This sibling changes the immutability policy, a different setting than diagnostics.

Choose Fabric 526 when: you need to set or update a retention-day immutability lock on already-collected diagnostic logs.
Choose this operation when: you need to turn diagnostic logging on or off, or change its destination — not lock the retention period of logs already being collected.
