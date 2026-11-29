---
plane: Fabric
spotultra_id: "631"
operation_id: SQLAuditSettings_SetAuditActionsAndGroups
capability: sql/sql-audit-settings/set-actions-and-groups
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit/setAuditActionsAndGroups
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 631 — SQLAuditSettings_SetAuditActionsAndGroups

## Operation

POST `/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit/setAuditActionsAndGroups` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation replaces the list of audit action groups tracked for one specific Fabric SQL endpoint item. The caller identifies the workspace and the SQL endpoint by ID and submits an array of audit action group names, such as groups covering successful or failed authentication events and completed batches; the service applies that exact list as the set of event categories the endpoint's auditing captures going forward.

This operation is narrower than the general update operation for a SQL endpoint's audit settings: it only sets which action groups are tracked, and does not change whether auditing is enabled or how many days logs are retained.

## What it returns or changes

It changes which categories of database events the targeted SQL endpoint's auditing captures, replacing the previous list with the array supplied in the request body. On success it returns 200 OK with no response body — the caller does not receive the resulting settings object back from this call.

## Who can call it and at what scope

The change is scoped to the single SQL endpoint identified by `itemId` within the given workspace — it does not affect any other item. The caller must have *audit* item permission on that SQL endpoint. The required delegated scope is `Item.Audit.All`. Supported identities are user, service principal, and managed identity.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header. The documented error condition `ItemNotFound` is returned when the requested SQL endpoint cannot be found. No preview/beta flag is stated. This operation does not enable or disable auditing and does not change the retention period; those are handled by a separate update operation.
