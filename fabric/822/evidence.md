---
plane: Fabric
spotultra_id: "822"
operation_id: Upgrade_UpgradeDataflows
capability: dataflows/dataflows/upgrade-gen1
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/gen1Upgrade
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 822 — Upgrade_UpgradeDataflows

## Spec source

`tools/sources/authoring/dataflows/actions/dataflows.json` — the operation located by `"x-spotultra-spotultra-id": "822"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `dataflow/swagger.json` paths["/workspaces/{workspaceId}/dataflows/gen1Upgrade"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/dataflow/swagger.json

## Live verification

Called on 2026-12-13 in scratch Fabric workspaces, with a user token, each time on one Gen1 dataflow imported for the test:

- The upgrade answered `202` with `Location`, `x-ms-operation-id` and `Retry-After`; the operation reached `Succeeded`, and its result held `summary` and one `migrations` row with `migrationStatus` `Succeeded` and `assessmentStatus` `ReadyToMigrate`.
- The row named its end time `migrationEndTime`, not `migrationEndDateTime` as the spec does (`definitions["dataflow.DataflowMigration"].properties`). The contract keeps the spec's name and reads `migrationEndTime` as an alias.
- The row also carried `ownerUserName`, the owner's user principal name, which the spec does not list. The spec copy adds it to `dataflow.DataflowMigration`, and the contract lists it as an optional member.
- `requiredActions` was absent, as the spec allows when nothing is required.

Both runs returned the same shape. The request ids are kept with the audit records outside this repository; the corpus holds no GUIDs.
