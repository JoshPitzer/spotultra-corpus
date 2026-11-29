---
plane: Fabric
spotultra_id: "572"
operation_id: Items_GetReportDefinition
capability: reports/reports/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/reports/{reportId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 572 — Items_GetReportDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/reports/{reportId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of a specific report — its underlying content parts, such as `report.json`, `definition.pbir`, and `.platform` — rather than the report's basic item-level properties. Each part is returned with its `path`, a base64-encoded `payload`, and a `payloadType`. The caller can optionally request a specific `format` of the definition via a query parameter.

The sensitivity label is explicitly not part of the returned definition, even if the report has one applied. This operation is blocked entirely for a report carrying an encrypted sensitivity label. Because retrieving a full definition can take time, this API supports long-running operations: the service may return 202 Accepted with a `Location` and `x-ms-operation-id` to poll for completion instead of returning the definition synchronously.

## What it returns or changes

This is a read-only operation; it changes no tenant state. On success (200 OK) it returns a `ReportDefinitionResponse` containing a `definition` object with a `parts` array describing the report's full underlying content. A 202 Accepted response indicates the retrieval is still in progress and must be polled via the returned operation reference.

## Who can call it and at what scope

The result is scoped to the single report identified by `reportId` within the workspace identified by `workspaceId`. The caller must have *read and write* permissions for that specific report — a stricter requirement than a plain read of the report's basic properties. The required delegated scope is `Report.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

This API is blocked for a report with an encrypted sensitivity label. No numeric rate limit is stated beyond the general 429 `Retry-After` behavior. The documented error condition is `OperationNotSupportedForItem`.
