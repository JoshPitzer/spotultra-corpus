---
plane: Fabric
spotultra_id: "773"
operation_id: Upgrade_ListReadiness
capability: dataflows/dataflows/list-gen1-upgrade-readiness
method: GET
path: /v1/workspaces/{workspaceId}/dataflows/gen1UpgradeReadinessResults
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 773 — Upgrade_ListReadiness

## 1. Planning a migration

A workspace admin runs fabric/773, groups the results by `status`, and sends the IDs of all `ReadyToMigrate` dataflows to fabric/822 in one batch.

## 2. Fixing blockers first

Several dataflows report `UpgradeUnavailable` with `HasUnresolvedConnections`. The owners fix the connections and run fabric/773 again until the status changes, then upgrade them with fabric/822.

## 3. Understanding a failed upgrade

A row returned by fabric/822 has `migrationStatus` `Failed`; the admin reads the dataflow's reasons in fabric/773 to see what has to change.
