---
plane: Fabric
spotultra_id: "406"
operation_id: Items_GetKQLQueryset
capability: kql/kql-queryset/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 406 — Items_GetKQLQueryset

## Operation

GET `/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of a single, already-identified KQL queryset in a Fabric workspace. It is a direct, by-id lookup: the caller supplies the workspace id and the KQL queryset's own id, and the operation returns that one item's current details rather than searching or listing.

## What it returns or changes

The response returns the KQL queryset's id, display name, description, item type, workspace id, folder id, any applied tags, its default identity, and a sensitivity label when one has been applied. Nothing about the item or the workspace is changed by this call.

## Who can call it and at what scope

The result is scoped to the single KQL queryset identified in the request, not tenant-wide. The caller must have read permissions for that KQL queryset. The caller needs the delegated scope KQLQueryset.Read.All, KQLQueryset.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Supported identities are a user, a service principal, or a managed identity.

## Limitations

The operation is subject to Fabric's service rate limit; when exceeded, a 429 response is returned with a `Retry-After` header indicating how many seconds to wait before retrying. The documented error code `ItemNotFound` is returned when the requested KQL queryset does not exist.
