---
plane: Fabric
spotultra_id: "773"
operation_id: Upgrade_ListReadiness
capability: dataflows/dataflows/list-gen1-upgrade-readiness
method: GET
path: /v1/workspaces/{workspaceId}/dataflows/gen1UpgradeReadinessResults
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 773 — Upgrade_ListReadiness

## Use this when

- I want to know which Gen1 dataflows in a workspace can be upgraded to Dataflow Gen2 as they are.
- I am planning a Gen1 to Gen2 migration and need the list of blockers per dataflow.
- An upgrade failed and I want to see the readiness reasons for that dataflow.
- I want to pick a safe first batch of dataflows to upgrade.
