---
plane: Fabric
spotultra_id: "573"
operation_id: Items_UpdateReportDefinition
capability: reports/reports/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/reports/{reportId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 573 — Items_UpdateReportDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/reports/{reportId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full definition of an existing report — replacing its underlying content parts (such as `report.json` and `definition.pbir`) with a new set supplied in the request body. The request body's only field is `definition`, a required `ReportDefinition` object containing the new `parts` array; there is no `displayName` or `description` field here, so this operation cannot touch the report's basic metadata — that is covered by a separate, narrower update operation.

The caller can optionally set `updateMetadata` to true; when combined with a `.platform` file included among the supplied parts, this causes the item's metadata to be updated from that `.platform` file's contents as part of the same call. Updating a report's definition does not affect its sensitivity label. Because replacing a definition can take time, this API supports long-running operations: the service may return 202 Accepted with a `Location` and `x-ms-operation-id` to track completion.

## What it returns or changes

This is a write operation. On success it changes tenant state by replacing the specified report's entire definition content with the supplied parts. A 200 OK response indicates the update completed with no body. A 202 Accepted response indicates the update is still in progress and must be tracked via the returned `Location`/`x-ms-operation-id`.

## Who can call it and at what scope

The effect is scoped to the single report identified by `reportId` within the workspace identified by `workspaceId`; the report's sensitivity label is explicitly unaffected. The caller must have *read and write* permissions for that specific report. The required delegated scope is `Report.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

No numeric rate limit is stated beyond the general 429 `Retry-After` behavior. Documented error conditions include `OperationNotSupportedForItem` and `CorruptedPayload` (the provided payload is corrupted).
