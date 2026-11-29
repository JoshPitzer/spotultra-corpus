---
plane: Fabric
spotultra_id: "105"
operation_id: Workspaces_ListWorkspaces
capability: tenant-inventory-audit/admin-workspaces/list
method: GET
path: /v1/admin/workspaces
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 105 — Workspaces_ListWorkspaces

## Operation

GET `/v1/admin/workspaces` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of workspaces across the entire tenant, not limited to workspaces the caller personally belongs to. The list can be narrowed with optional filters: `type` (personal, workspace, or adminworkspace), `state` (active or deleted), `name`, and `capacityId` (workspaces assigned to a specific capacity). An `include` parameter can request additional per-workspace data — currently `encryption` — and an `encryptionStatus` filter can further narrow results to workspaces with a matching customer-managed-key (CMK) encryption status; that filter only takes effect when `include` contains `encryption`.

Because the tenant can hold very large numbers of workspaces, results are paginated: each request returns up to 10,000 records, with a continuation token for retrieving further pages.

## What it returns or changes

Each returned workspace includes its id, name, type, state, the capacity and domain it's assigned to, and any applied tags. When encryption data is requested via `include`, each workspace can also carry an `encryption` object showing its CMK encryption status (Disabled, Active, EnableInProgress, DisableInProgress, or Failed), key identifier, and — during a transition — its previous status and key identifier. When more results remain, the response carries a `continuationToken` and `continuationUri` for the next page.

## Who can call it and at what scope

This is a Fabric tenant-admin operation under the `/admin/` path: it returns every workspace in the tenant — including ones the caller does not personally belong to, and deleted workspaces via the `state` filter — not just workspaces the caller can access. The caller must be a Fabric administrator, or authenticate using a service principal. The required delegated scope is Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are a user (holding Fabric administrator rights) or a service principal / managed identity.

## Limitations

Maximum 200 requests per hour. Up to 10,000 workspaces are returned per page; the `continuationToken`/`continuationUri` pair retrieves further pages. The `encryptionStatus` filter has effect only when `include` contains `encryption`. This API is part of a Preview release and is provided for evaluation and development purposes only; it isn't recommended for production use.
