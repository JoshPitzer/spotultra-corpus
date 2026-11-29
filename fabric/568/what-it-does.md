---
plane: Fabric
spotultra_id: "568"
operation_id: Items_CreateReport
capability: reports/reports/create
method: POST
path: /v1/workspaces/{workspaceId}/reports
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 568 — Items_CreateReport

## Operation

POST `/v1/workspaces/{workspaceId}/reports` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new report item in a specified Fabric workspace. Only `displayName` is always required; beyond that the caller picks one of two creation modes and must supply exactly one of their inputs. With `definition`, the caller controls the full report structure: a `ReportDefinition` object containing a `parts` array — each part has a `path` (such as `report.json`, `definition.pbir`, or `.platform`), a base64-encoded `payload`, and a `payloadType` of `InlineBase64`. With `creationPayload`, the caller instead gives a `semanticModelReference` to an existing semantic model by its item ID and workspace ID (`referenceType` `ById`, the only reference type the spec allows here), and the service creates an empty report connected to that model. The spec states that either `definition` or `creationPayload` is required and the two can't be used together.

Optionally, the caller can also supply a `description` (up to 256 characters), a `folderId` to place the report in a specific folder (defaulting to the workspace root if omitted), and `sensitivityLabelSettings` to apply a sensitivity label at creation time.

This API supports long-running operations: because provisioning a report can take time, the service may return 202 Accepted with a `Location` and `x-ms-operation-id` to track completion, rather than completing synchronously.

## What it returns or changes

This is a write operation. On success it creates a new report item in the target workspace, built either from the supplied definition content or as an empty report connected to the referenced semantic model. A 201 Created response returns the created `Report` object (with fields such as `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel`). A 202 Accepted response indicates the report is still being provisioned, and the operation's progress can be tracked via the returned `Location`/`x-ms-operation-id`.

## Who can call it and at what scope

The effect is scoped to creating one new item within the workspace identified by `workspaceId`. The caller must have a *contributor* workspace role; when using `creationPayload`, the caller also needs read access to the referenced semantic model, even if it lives in another workspace. The required delegated scope is `Report.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

To create a report item, the user must have the appropriate Microsoft Fabric license. No numeric rate limit is stated beyond the general 429 `Retry-After` behavior. Documented error conditions include `InvalidItemType`, `ItemDisplayNameAlreadyInUse` (display name already used), `CorruptedPayload` (the provided definition payload is corrupted), and `WorkspaceItemsLimitExceeded` (the workspace's item limit has been reached).
