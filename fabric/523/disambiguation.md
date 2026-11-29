---
plane: Fabric
spotultra_id: "523"
operation_id: OneLakeSettings_GetSettings
capability: onelake/settings/get
method: GET
path: /v1/workspaces/{workspaceId}/onelake/settings
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 523 — OneLakeSettings_GetSettings

## Commonly confused with

### Fabric 524 — OneLakeSettings_ModifyDefaultTier

This sibling changes the workspace's default OneLake storage tier rather than reading the current settings.

Choose Fabric 524 when: you need to set or change the default access tier (Hot, Cool, or Cold) that new, untiered files are stored in.
Choose this operation when: you only need to see what the current default tier (and the rest of the OneLake settings) already is.

### Fabric 525 — OneLakeSettings_ModifyDiagnostics

This sibling changes diagnostic logging settings — turning logging on or off, or changing its destination lakehouse — rather than reading current settings.

Choose Fabric 525 when: you need to enable, disable, or redirect OneLake diagnostic logging for the workspace.
Choose this operation when: you only need to see whether diagnostics are currently enabled and where they are being sent.

### Fabric 526 — OneLakeSettings_ModifyImmutabilityPolicy

This sibling changes the immutability (WORM-style) policy setting on diagnostic logs rather than reading current settings.

Choose Fabric 526 when: you need to create or update the retention-day immutability policy applied to a workspace's diagnostic logs.
Choose this operation when: you only need to see whether an immutability policy exists and what retention period it currently enforces.
