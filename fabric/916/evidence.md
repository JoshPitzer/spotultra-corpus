---
plane: Fabric
spotultra_id: "916"
operation_id: Items_UpgradeSqlEndpointMetadataSync
capability: sql/sql-endpoint/upgrade-sql-endpoint-metadata-sync
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/upgradeMetadataSync
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 916 — Items_UpgradeSqlEndpointMetadataSync

## Spec source

`tools/sources/authoring/sql/actions/sql-endpoint.json` — the operation located by `"x-spotultra-spotultra-id": "916"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `sqlEndpoint/swagger.json` paths["/workspaces/{workspaceId}/sqlEndpoints/{itemId}/upgradeMetadataSync"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/sqlEndpoint/swagger.json

## Live verification

Called on 2026-12-13 on the SQL analytics endpoints of two new lakehouses in scratch Fabric workspaces, with a user token:

- Each upgrade answered `202` with `Location`, `x-ms-operation-id` and `Retry-After`; the operation reached `Succeeded`, and its result was `syncArchitectureVersion` `V2`, an empty `tableStatuses` and `itemMigrationStatus` `succeeded`, in lower case. A new lakehouse's endpoint already syncs with V2, so no table needed converting.
- The spec's values are `Failed`, `PartiallySucceeded` and `Succeeded` (`definitions["sqlEndpoint.ItemMigrationStatus"]`), and the contract's enum 411 lists them. That enum is open, so Spotultra MCP accepts `succeeded` as a value it does not know; it compares values exactly. The enum is left as the spec gives it, and the cards tell the caller to compare without regard to case.
- Read afterwards, the migration status (fabric/883) also gave the last attempt's status as `succeeded`.

The request ids are kept with the audit records outside this repository; the corpus holds no GUIDs.
