---
plane: Fabric
spotultra_id: "466"
operation_id: Mirroring_StopMirroring
capability: mirroring/mirrored-database/stop-mirroring
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/stopMirroring
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 466 — Mirroring_StopMirroring

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-database.json` — the operation located by `"x-spotultra-spotultra-id": "466"` on the Fabric plane. Its `x-spotultra-full-path` is `/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/stopMirroring`. There is no request body — the `parameters` array lists only two path parameters. No `x-ms-fabric-sdk-long-running-operation` flag is present on this operation.

Discrepancy noted in the raw spec text: the `parameters` array names the second path parameter `sqlDatabaseId` ("The SQL database ID"), not `mirroredDatabaseId`, even though the URL template itself uses `{mirroredDatabaseId}`, and the `summary`/`description` text reads "Stops the mirroring of the specified SQL database." with permissions phrased as "read and write permissions for the SQL database" and scope `SQLDatabase.ReadWrite.All or Item.ReadWrite.All`. This is inconsistent with every other operation in this same spec file, which consistently uses `mirroredDatabaseId` and `MirroredDatabase.*` scopes. The current official Microsoft documentation for this exact host and path (below) resolves the discrepancy in favor of "mirrored database": it names the path parameter `mirroredDatabaseId`, describes the target as "the mirrored database," and requires `MirroredDatabase.ReadWrite.All or Item.ReadWrite.All`. This evidence file relies on the documentation's wording for the target resource and required scope, since it is authoritative and consistent with every sibling operation in this file; the discrepancy itself is recorded here for traceability.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-database.json` (spec record)

Stops the mirroring. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/stopMirroring"]["post"].summary`)
Permissions: the caller must have *read and write* permissions for the mirrored database. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/stopMirroring"]["post"].description`)
Required Delegated Scopes: MirroredDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/stopMirroring"]["post"].description`)
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/stopMirroring`. URI parameters: `mirroredDatabaseId` (path, required, uuid — "The mirrored database ID." (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/stopMirroring"]["post"].parameters[1].description`)) and `workspaceId` (path, required, uuid).
(A second spec-vs-documentation discrepancy: the raw spec's own `default` response text for this operation states `ItemNotFound` — "The requested item was not found" (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/stopMirroring"]["post"].responses.default.description`) — rather than `UnknownError`. This evidence file follows the live documentation above, which is the authoritative and current source.)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroreddatabase/mirroring/stop-mirroring

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
No request body is documented.
Response `200 OK` — request completed successfully, no response body.
`429 Too Many Requests` returns a `Retry-After` header.
Common error code: `UnknownError` — an error occurred.
