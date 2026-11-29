---
plane: Fabric
spotultra_id: "404"
operation_id: Items_CreateKQLQueryset
capability: kql/kql-queryset/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 404 — Items_CreateKQLQueryset

## Operation

POST `/v1/workspaces/{workspaceId}/kqlQuerysets` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new KQL queryset — a Fabric item that stores one or more saved KQL (Kusto Query Language) queries — in a specified workspace. A display name is required; a description, a target folder, a full definition (the saved query tabs and data source configuration), and sensitivity label settings can all be supplied optionally at creation time. If no folder is specified, the new KQL queryset is placed at the workspace root. This operation supports Fabric's long-running-operation pattern, so a create request may complete immediately or may be accepted and continue in the background.

## What it returns or changes

On immediate success, the response returns the newly created KQL queryset object, including its generated id, display name, description, item type, workspace id, folder id, and sensitivity label. When the creation is accepted for background processing instead, the response carries a `Location` header, an `x-ms-operation-id`, and a `Retry-After` header so the caller can track the operation to completion. Supplying `folderId` changes which folder the new item is created in; supplying `definition` populates the queryset's saved query content at creation time rather than leaving it empty; supplying `sensitivityLabelSettings` applies a sensitivity label to the new item.

## Who can call it and at what scope

The effect is scoped to the single workspace named in the request: the new KQL queryset is created only there, not tenant-wide. The caller must hold at least the contributor workspace role on that workspace. The caller needs the delegated scope KQLQueryset.ReadWrite.All or Item.ReadWrite.All. Supported identities are a user, a service principal, or a managed identity.

## Limitations

The operation is subject to Fabric's service rate limit; when exceeded, a 429 response is returned with a `Retry-After` header indicating how many seconds to wait before retrying. Documented error codes include `InvalidItemType` (item type is invalid), `ItemDisplayNameAlreadyInUse` (the display name is already used in the workspace), `CorruptedPayload` (the provided payload is corrupted), and `WorkspaceItemsLimitExceeded` (the workspace's item limit was exceeded).
