---
plane: Fabric
spotultra_id: "525"
operation_id: OneLakeSettings_ModifyDiagnostics
capability: onelake/settings/modify-diagnostics
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyDiagnostics
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 525 — OneLakeSettings_ModifyDiagnostics

## 1. Turning on diagnostic logging for a new workspace

A workspace admin needs visibility into OneLake activity for a newly created workspace and wants the logs captured in an existing lakehouse dedicated to diagnostics. They call this operation with `status: "Enabled"` and a `destination` pointing at that lakehouse's item ID and workspace, and track completion via the returned operation ID if the request is accepted for asynchronous processing.

## 2. Disabling diagnostics that are no longer needed

An admin realizes a workspace's diagnostic logging was left on after a troubleshooting exercise and wants to turn it off to reduce noise. They call this operation with just `status: "Disabled"`, since no destination is required when disabling.

## 3. Redirecting diagnostic logs to a new lakehouse

An organization consolidates its diagnostic log storage into a new central lakehouse and needs an existing workspace's OneLake diagnostics repointed there. They call this operation with `status: "Enabled"` and a `destination` referencing the new lakehouse's item ID and workspace ID, replacing the previous destination.
