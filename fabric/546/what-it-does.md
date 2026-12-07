---
plane: Fabric
spotultra_id: "546"
operation_id: Items_GetOrgAppAudienceDefinition
capability: apps/org-app-audiences/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 546 — Items_GetOrgAppAudienceDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of one specific OrgAppAudience — the underlying file content that makes up the item, not just its summary properties like display name or description. It's issued as a POST rather than a plain GET because retrieving a definition can take longer than a normal request and is handled as a long-running operation. The item's sensitivity label is explicitly not part of what this call returns.

## What it returns or changes

When the retrieval completes within the request, the response is `200 OK` with an `OrgAppAudienceDefinitionResponse`: a `definition` object made up of one or more `parts`, each identified by a file `path`, carrying a base64-encoded `payload`, and tagged with a `payloadType`. If retrieval takes longer, the service instead returns `202 Accepted` with a `Location` header, an `x-ms-operation-id`, and a `Retry-After` value so the caller can poll for the finished result. The `definition` may also carry a `format` string; Microsoft documents it with no fixed set of values, and its OrgAppAudience definition article lists JSON as the one format these items support. This operation takes no `format` query parameter (see `evidence.md`). This is a read of definition content — it does not change the OrgAppAudience itself, though the request is made via POST because of its long-running nature.

## Who can call it and at what scope

Results are scoped to the single OrgAppAudience named in the request, not tenant-wide: the caller must hold read and write permissions on that specific item. The required delegated scope is `Item.ReadWrite.All`. A signed-in user identity is supported, and Microsoft's documentation for this operation also lists support for service principal and managed identities.

## Limitations

The service enforces a rate limit; a `429 Too Many Requests` response carries a `Retry-After` header. If the item type doesn't support definition retrieval, the call fails with `OperationNotSupportedForItem`. The returned definition never includes the item's sensitivity label. When that label applies encryption, the definition is returned only to a caller whose usage rights, set in Microsoft Purview, are enough to remove the label.
