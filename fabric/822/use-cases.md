---
plane: Fabric
spotultra_id: "822"
operation_id: Upgrade_UpgradeDataflows
capability: dataflows/dataflows/upgrade-gen1
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/gen1Upgrade
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 822 — Upgrade_UpgradeDataflows

## 1. Upgrading the ready set

An admin runs fabric/773, takes the IDs of the `ReadyToMigrate` dataflows (up to 50 per call), and upgrades them with fabric/822; a 202 response is followed with fabric/91 and the result read with fabric/92.

## 2. Retrying failures

The batch summary shows two failures; their `migrationError.isRetriable` is true with `DataflowBusy`. The admin waits and resubmits only those two IDs to fabric/822.

## 3. Owner-only permissions

A dataflow owner who is not a workspace admin submits five dataflows to fabric/822; the three they own are upgraded and the other two come back as failed rows with `InsufficientPrivileges`.
