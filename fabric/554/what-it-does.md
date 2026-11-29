---
plane: Fabric
spotultra_id: "554"
operation_id: Items_UpdateOrgAppDefinition
capability: apps/org-apps/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 554 — Items_UpdateOrgAppDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overwrites the public definition — the packaged content — of one already-existing OrgApp, identified by its ID, in the specified workspace. The caller supplies the new `definition` (its format and definition parts) as the request body, and it replaces whatever definition the OrgApp previously held. Updating the definition does not affect the item's sensitivity label.

An optional `updateMetadata` flag controls whether, when the definition includes a `.platform` file, the item's own metadata (such as its display name) is updated from that file's contents as part of the same call. Because applying a new definition can take time, this operation is a long-running operation: it may complete immediately, or return an in-progress response that the caller tracks to completion.

## What it returns or changes

This is a write: it replaces the OrgApp's stored definition with the one supplied in the request. A successful synchronous update returns 200 OK with no response body. If the update is still in progress, the response is 202 Accepted with a `Location` header, an `x-ms-operation-id`, and a `Retry-After` header for tracking the operation. The OrgApp's display name, description, folder, and sensitivity label are unaffected unless `updateMetadata` is set and the supplied definition includes a `.platform` file that changes metadata.

## Who can call it and at what scope

The effect is scoped to the single OrgApp named by `orgAppId` inside the workspace named by `workspaceId`. The caller must have *read and write* permissions for that specific OrgApp, and the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

If the service rate limit is exceeded, the API returns 429 with a `Retry-After` header. The call fails with OperationNotSupportedForItem if updating the definition isn't supported for the requested item, or with CorruptedPayload if the supplied definition payload is invalid. The update can complete asynchronously as a long-running operation, tracked via the `Location`/`x-ms-operation-id`/`Retry-After` headers on a 202 response. No other rate limit or preview/beta restriction is stated in the spec or documentation.
