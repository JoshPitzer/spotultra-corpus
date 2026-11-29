---
plane: Fabric
spotultra_id: "407"
operation_id: Items_UpdateKQLQueryset
capability: kql/kql-queryset/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 407 — Items_UpdateKQLQueryset

## Operation

PATCH `/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of a single, already-identified KQL queryset in a Fabric workspace. It changes only the item's display name and description — its metadata — not the saved queries or data source configuration stored in its definition.

## What it returns or changes

The request body can carry a new `displayName` (which must follow the platform's naming rules for the item type) and a new `description` (up to 256 characters). On success, the response returns the updated KQL queryset object reflecting the new values. Fields not supplied in the request are left unchanged.

## Who can call it and at what scope

The effect is scoped to the single KQL queryset identified in the request, within the specified workspace, not tenant-wide. The caller must have read and write permissions for that KQL queryset. The caller needs the delegated scope KQLQueryset.ReadWrite.All or Item.ReadWrite.All. Supported identities are a user, a service principal, or a managed identity.

## Limitations

The operation is subject to Fabric's service rate limit; when exceeded, a 429 response is returned with a `Retry-After` header indicating how many seconds to wait before retrying. Documented error codes include `ItemNotFound` (the item was not found) and `InvalidRequest` (the update request was invalid).
