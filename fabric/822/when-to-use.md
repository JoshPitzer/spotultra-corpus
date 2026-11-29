---
plane: Fabric
spotultra_id: "822"
operation_id: Upgrade_UpgradeDataflows
capability: dataflows/dataflows/upgrade-gen1
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/gen1Upgrade
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 822 — Upgrade_UpgradeDataflows

## Use this when

- I want to move Gen1 dataflows to Dataflow Gen2 without changing their IDs.
- I have a list of dataflows marked ready and want to upgrade them in one batch.
- A previous batch partly failed and I want to retry the retriable rows.
- I am an admin of the workspace and upgrading dataflows owned by several people.
