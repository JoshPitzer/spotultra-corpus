---
plane: Fabric
spotultra_id: "523"
operation_id: OneLakeSettings_GetSettings
capability: onelake/settings/get
method: GET
path: /v1/workspaces/{workspaceId}/onelake/settings
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 523 — OneLakeSettings_GetSettings

## 1. Confirming the current default storage tier before a cost review

A workspace administrator is reviewing OneLake storage spend and needs to know what default access tier (Hot, Cool, or Cold) the workspace is currently using for untiered files, so they can decide whether it should be changed to reduce cost. Reading the settings gives them the current `lifecycle.defaultTier` value without guessing based on past changes.

## 2. Checking whether diagnostic logging is enabled and where it goes

An admin has been told that OneLake diagnostic logs for a workspace may already be flowing to a lakehouse, but wants to confirm the exact status and destination before making further changes. Reading the settings shows the `diagnostics.status` and, if enabled, the destination lakehouse reference.

## 3. Verifying an immutability policy took effect

After a retention requirement was applied to a workspace's diagnostic logs, an admin wants to confirm the change is in place and check the exact retention period now enforced. Reading the settings returns the `immutabilityPolicies` entries, including scope and retention days, letting the admin verify the configuration without re-issuing the change.
