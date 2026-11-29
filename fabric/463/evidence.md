---
plane: Fabric
spotultra_id: "463"
operation_id: Mirroring_GetMirroringStatus
capability: mirroring/mirrored-database/get-mirroring-status
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getMirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 463 — Mirroring_GetMirroringStatus

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-database.json` — the operation located by `"x-spotultra-spotultra-id": "463"` on the Fabric plane. The `parameters` array lists only the required `workspaceId` and `mirroredDatabaseId` path parameters — there is no `"in": "body"` parameter, confirming this POST-verbed operation sends no request body. It is explicitly marked `"x-ms-fabric-sdk-long-running-operation": false`. The 200 response schema is `mirroredDatabase.MirroringStatusResponse` (`status`, an enum of `Initializing`/`Initialized`/`Starting`/`Running`/`Paused`/`Stopping`/`Stopped`, plus an optional `error`). Consistent with the batch's is_write convention for read-only status-check POSTs, this operation is recorded `is_write: false`.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-database.json` (spec record)

Get the status of the mirrored database. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getMirroringStatus"]["post"].summary`)
Permissions: the caller must have *read* permissions for the mirrored database. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getMirroringStatus"]["post"].description`)
Required Delegated Scopes: MirroredDatabase.Read.All or MirroredDatabase.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getMirroringStatus"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroreddatabase/mirroring/get-mirroring-status

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getMirroringStatus`. No request body is documented.
Response `200 OK` returns a `MirroringStatusResponse`: `status` (a `MirroringStatus` value: `Initializing`, `Initialized`, `Starting`, `Running`, `Paused`, `Stopping`, or `Stopped`) and an optional `error` set if an error happens in mirroring.
`429 Too Many Requests` returns a `Retry-After` header.
Common error code: `UnknownError` — an error occurred.

## Effect — non-mutating POST

This operation reads the mirroring status of a mirrored database and returns it. It reports on
state the service already holds, and no request member it accepts changes stored state. Its POST
verb, and any long-running-operation lifecycle it uses to deliver that answer, do not make it a
write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.

## Upstream change

The spec copy was brought to `mirroredDatabase/swagger.json` paths["/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getMirroringStatus"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[error.moreDetails].items.members[+parameters]`
- `response.variants[200].members[+error.parameters]`
