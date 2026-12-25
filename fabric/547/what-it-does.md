---
plane: Fabric
spotultra_id: "547"
operation_id: Items_UpdateOrgAppAudienceDefinition
capability: apps/org-app-audiences/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 547 — Items_UpdateOrgAppAudienceDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation replaces the full public definition of one specific OrgAppAudience — its underlying file content — with the definition supplied in the request. It overrides what is currently stored, rather than merging or patching individual parts. Always send `settings` in `definition.json` (`{}` is enough): left out, they are cleared, and an app with an audience without them does not open. The update is handled as a long-running operation because applying a new definition can take longer than a single request-response cycle. The item's sensitivity label is explicitly unaffected by this call.

## What it returns or changes

The request body supplies a `definition` made up of one or more `parts`, each with a `path`, a base64-encoded `payload`, and a `payloadType`; that content becomes the OrgAppAudience's new definition, replacing whatever it held before. The optional `updateMetadata` query parameter, when set to true and a `.platform` file is included among the parts, also updates the item's metadata from that file's contents. A successful, immediately-completed call returns `200 OK` with no body. If the update takes longer, the service instead returns `202 Accepted` with a `Location` header, an `x-ms-operation-id`, and a `Retry-After` value so the caller can poll for completion.

## Who can call it and at what scope

The effect is scoped to the single OrgAppAudience named in the request, within its workspace, not tenant-wide: the caller must hold read and write permissions on that specific item. The required delegated scope is `Item.ReadWrite.All`. A signed-in user identity is supported, and Microsoft's documentation for this operation also lists support for service principal and managed identities.

## Limitations

The service enforces a rate limit; a `429 Too Many Requests` response carries a `Retry-After` header. If the item type doesn't support definition updates, the call fails with `OperationNotSupportedForItem`; a malformed payload fails with `CorruptedPayload`. The item's sensitivity label is not changed by this operation.
