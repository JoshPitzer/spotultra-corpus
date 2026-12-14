---
plane: PowerBI
spotultra_id: "16"
operation_id: Capacities_GetCapacityUsersAsAdmin
capability: user-access/artifact-users/capacity
method: GET
path: /v1.0/myorg/admin/capacities/{capacityId}/users
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 16 — Capacities_GetCapacityUsersAsAdmin

## Operation

GET `/v1.0/myorg/admin/capacities/{capacityId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This is a tenant-admin operation under `/admin/` that returns the full list of users, groups, and service principals that currently hold an access-right entry on a specific Power BI capacity, identified by its capacity ID. It works for any capacity in the tenant, not only capacities the caller personally administers or was granted rights on.

For each principal it lists, the response reports the principal's display name, email address, identifier, a Microsoft Graph identifier (`graphId`, available only through admin APIs like this one), user type, principal type, and the exact access right the principal holds on the capacity — whether they have no access, contributor-level rights that let them assign workspaces to the capacity, or full administrator rights on the capacity.

Because it is an admin API, it does not depend on the caller having been granted access to the capacity itself; the caller's authority comes from their administrator role instead.

## What it returns or changes

The response is an OData-wrapped array (`CapacityUsers`) where each entry (`CapacityUser`) reports `displayName`, `emailAddress`, `identifier`, `graphId`, `userType`, `principalType` (None, User, Group, or App), and `capacityUserAccessRight` (None, Assign, or Admin). This is a read-only call: it changes no tenant state and takes no optional parameters beyond the capacity id in the path.

## Who can call it and at what scope

This is a tenant-admin operation: the caller must be a Fabric/Power BI administrator, and the results span the whole tenant rather than only capacities the caller personally has access to. When authenticating with a standard delegated admin access token, the caller needs the delegated scope Tenant.Read.All or Tenant.ReadWrite.All; that scope must not be present when authenticating via a service principal, and any service principal used must not have admin-consent-required Power BI permissions configured in the Azure portal.

## Limitations

Maximum 200 requests per hour. No pagination behavior is stated for this operation.

Capacity-user entries may contain null `profile`, `emailAddress`, or `userType`. A null profile does not describe a service principal profile and has no profile identifier to resolve.
