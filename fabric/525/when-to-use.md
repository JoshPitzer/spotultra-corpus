---
plane: Fabric
spotultra_id: "525"
operation_id: OneLakeSettings_ModifyDiagnostics
capability: onelake/settings/modify-diagnostics
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyDiagnostics
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 525 — OneLakeSettings_ModifyDiagnostics

## Use this when

- You want to turn on OneLake diagnostic logging for a workspace and send those logs to a specific lakehouse.
- You want to turn off OneLake diagnostic logging for a workspace that no longer needs it.
- You need to redirect where a workspace's OneLake diagnostic logs are being written, pointing them at a different lakehouse.
- You are setting up diagnostic logging for the first time and need to supply the destination lakehouse along with enabling the setting.
- You need to remove the configured log destination on a workspace while leaving diagnostics disabled.
- You are prepared for the change to run as a long-running operation and want to track its progress via the returned operation ID.
