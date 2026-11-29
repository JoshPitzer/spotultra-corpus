---
plane: Fabric
spotultra_id: "282"
operation_id: Items_UpdateEventhouse
capability: eventhouse/eventhouse/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 282 — Items_UpdateEventhouse

## Operation

PATCH `/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the display name and/or description of an existing eventhouse, identified by its item ID within a workspace. It changes the eventhouse's identifying metadata without affecting its underlying data, KQL databases, or connection endpoints — the item itself continues to exist under the same ID.

## What it returns or changes

The request body may include a new `displayName` and/or a new `description` for the eventhouse; both are optional, so the caller supplies only the fields being changed. On success, the response returns the updated `Eventhouse` object reflecting the new values. The eventhouse's item ID, workspace ID, query and ingestion service URIs, KQL database associations, and other properties are unaffected by this call.

## Who can call it and at what scope

The change is scoped to the single eventhouse named in the request, within the workspace named in the request — it does not affect other items or other workspaces. The caller must have *read and write* permissions for the eventhouse, and the request must carry the Eventhouse.ReadWrite.All or Item.ReadWrite.All delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

The endpoint is subject to the service's rate limiting: exceeding it returns a 429 response with a `Retry-After` header. The call fails with an ItemNotFound error if the eventhouse doesn't exist, or an InvalidRequest error if the update request itself is invalid. The display name may only contain alphanumeric characters, underscores, periods, and hyphens; the description is limited to 256 characters.
