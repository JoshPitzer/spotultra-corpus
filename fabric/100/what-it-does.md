---
plane: Fabric
spotultra_id: "100"
operation_id: Users_ListAccessEntities
capability: user-access/user-access/list-access-entities
method: GET
path: /v1/admin/users/{userId}/access
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 100 — Users_ListAccessEntities

## Operation

GET `/v1/admin/users/{userId}/access` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This is a tenant-admin operation (its path starts with `/v1/admin/`): it returns a list of permission details for Fabric and Power BI items that a specified user can access, tenant-wide, not limited to items the caller itself can see. Given a user's graph ID or user principal name, it enumerates the individual items (Fabric items, datamarts, reports, dashboards, semantic models, apps, and dataflows, returned in that page order) the target user has some permission on, along with the exact permissions granted for each.

The listing can optionally be narrowed to a single item type using the `type` query parameter, and it supports pagination for users with large numbers of accessible items.

## What it returns or changes

The response is an `AccessEntityResponse` containing an `accessEntities` array. Each entry includes the item's `id`, `displayName`, `category` (currently always `Item`), `type` (e.g. Report, Notebook, Lakehouse, and many other Fabric/Power BI item types), and `itemAccessDetails`, which lists the specific `permissions` the user holds on that item (such as Read, Write, Reshare, Explore, or Execute) plus any `additionalPermissions`. A `continuationToken` and `continuationUri` are included when more results remain, up to 10,000 records per request.

## Who can call it and at what scope

This is a tenant-admin operation: results cover items across the entire tenant that the specified target user can access, not items scoped to the calling administrator's own access. The caller must be a Fabric administrator or authenticate using a service principal. The required delegated scopes are Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API is part of a Preview release, provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use. Maximum 200 requests per hour. Pagination returns a maximum of 10,000 records per request, with a continuation token for further pages. A 429 response includes a `Retry-After` header. The `InvalidPrincipal` error occurs if the user ID doesn't exist in Microsoft Entra or the caller lacks permission to call the API.
