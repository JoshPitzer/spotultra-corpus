---
plane: Fabric
spotultra_id: "379"
operation_id: OneLakeShortcuts_CreatesShortcutsInBulk
capability: onelake/shortcuts/bulk-create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/bulkCreate
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 379 — OneLakeShortcuts_CreatesShortcutsInBulk

## Spec source

`tools/sources/authoring/onelake/actions/shortcuts.json` — the operation located by `"x-spotultra-spotultra-id": "379"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/onelake/actions/shortcuts.json` (spec record)

Creates bulk shortcuts. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/bulkCreate"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/bulkCreate"]["post"].description`)
Required Delegated Scopes: OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/bulkCreate"]["post"].description`)
Common error codes: `ItemNotFound`, `UnknownError`. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/bulkCreate"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-shortcuts/creates-shortcuts-in-bulk

This API is part of a Preview release, provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/bulkCreate`, with optional query parameter `shortcutConflictPolicy` (same values and default `Abort` as single-shortcut create: `Abort`, `GenerateUniqueName`, `CreateOrOverwrite`, `OverwriteOnly`), applied to every shortcut in the request.
Request body (`BulkCreateShortcutsRequest`, required): `createShortcutRequests`, an array of `CreateShortcutWithTransformRequest` objects, each with `name`, `path`, `target` (one of the same destination types as single create), and an optional `transform` (currently only `csvToDelta`). The spec and documentation state no maximum count on the number of shortcuts in this array.
Responses: `202 Accepted` when shortcut creation is in progress — headers include `Location` (operation status URL), `Retry-After`, and `x-ms-operation-id` for tracking the long-running operation; or `200 OK` with a `BulkCreateShortcutResponse` once complete.
`BulkCreateShortcutResponse.value` is an array of `CreateShortcutResponse`, one per requested shortcut, each carrying: `request` (the original `name`/`path`), `status` (`Succeeded` or `Failed`), and either `result` (the created `Shortcut`, on success) or `error` (an `ErrorResponse`, on failure) — so the response distinguishes success or failure per individual shortcut in the batch rather than failing or succeeding the whole call as a unit. The documented sample `200 OK` response lists succeeded and failed entries side by side in one `value` array, a failed entry carrying `error` (with `errorCode` and `message`) instead of `result`. In the sample, one shortcut fails with the error code `ShorcutsOperationNotAllowed` (spelled that way) because a shortcut with the same name already exists and the `Abort` conflict policy is in force, while the other shortcuts in the batch succeed.
429 Too Many Requests returns a `Retry-After` header.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/shortcuts/bulkCreate"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[error.moreDetails].items.members[+parameters]`
- `response.variants[200].members[value].items.members[+error.parameters]`
