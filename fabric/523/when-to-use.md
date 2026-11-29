---
plane: Fabric
spotultra_id: "523"
operation_id: OneLakeSettings_GetSettings
capability: onelake/settings/get
method: GET
path: /v1/workspaces/{workspaceId}/onelake/settings
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 523 — OneLakeSettings_GetSettings

## Use this when

- You want to know whether OneLake diagnostic logging is currently turned on for a workspace, and if so, which lakehouse it is writing to.
- You need to confirm what the workspace's default OneLake storage access tier is set to right now (Hot, Cool, or Cold).
- You want to check whether an immutability (retention-lock) policy is configured on a workspace's diagnostic logs, and what retention period it enforces.
- You need to verify whether OneLake lifecycle management is enabled for a workspace before deciding whether to change it.
- You are auditing a workspace's OneLake configuration as a whole, as a single consolidated snapshot, before or after making changes.
- You want to confirm that a prior change to diagnostics, default tier, or immutability policy actually took effect.
