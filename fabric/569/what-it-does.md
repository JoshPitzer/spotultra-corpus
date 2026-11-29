---
plane: Fabric
spotultra_id: "569"
operation_id: Items_DeleteReport
capability: reports/reports/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 569 — Items_DeleteReport

## Operation

DELETE `/v1/workspaces/{workspaceId}/reports/{reportId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes one specific report, identified by both its workspace ID and its own report ID, from a Fabric workspace. By default the item is soft-deleted if the item type supports soft deletion, meaning it can potentially be recovered; the caller can instead request a hard delete via the `hardDelete` query parameter, which permanently removes the report and makes it unrecoverable.

Because this is a targeted delete against a known `reportId`, it acts on exactly one report per call; it does not accept a filter or a batch of report IDs.

## What it returns or changes

This is a write operation. On success it changes tenant state by removing the specified report from the workspace — either soft-deleting it (default, or when `hardDelete` is false) or permanently deleting it (when `hardDelete` is true). The response on success is 200 OK with no body.

## Who can call it and at what scope

The effect is scoped to the single report identified by `reportId` within the workspace identified by `workspaceId`; no other reports or items are affected. The caller must have *write* permissions for that specific report. The required delegated scope is `Report.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities are user, service principal, and managed identity.

## Limitations

No numeric rate limit is stated beyond the general 429 `Retry-After` behavior. Documented error conditions include `ItemNotFound` (the report doesn't exist), `InsufficientWorkspaceRole` (the caller lacks sufficient workspace role), `FeatureNotAvailable` and `UnsupportedItemType` (soft deletion not available or not supported for this item type), `TenantSwitchDisabled` (soft deletion disabled by the tenant admin), and `InvalidTargetItemStateForSoftDeletion` / `InvalidParentItemStateForSoftDeletion` (the item or its parent is in an invalid state for soft deletion).
