---
plane: PowerBI
spotultra_id: "24"
operation_id: Dataflows_GetDataflowUsersAsAdmin
capability: user-access/artifact-users/dataflow
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/users
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 24 — Dataflows_GetDataflowUsersAsAdmin

## Operation

GET `/v1.0/myorg/admin/dataflows/{dataflowId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This is a tenant-admin operation under `/admin/` that returns the full list of users, groups, and service principals that currently hold an access-right entry on a specific Power BI dataflow, identified by its dataflow ID. It works for any dataflow in the tenant, not only dataflows the caller personally owns or was shared.

For each principal it lists, the response reports the principal's display name, email address, identifier, a Microsoft Graph identifier (`graphId`, available only through admin APIs like this one), user type, principal type, and the exact access right the principal holds on the dataflow — ranging from no access (which removes permission entirely) through Read, ReadWrite, ReadReshare, up to Owner.

Because it is an admin API, it does not depend on the caller having been granted access to the dataflow itself; the caller's authority comes from their administrator role or service-principal authentication instead.

## What it returns or changes

The response is an OData-wrapped array (`DataflowUsers`) where each entry (`DataflowUser`) reports `displayName`, `emailAddress`, `identifier`, `graphId`, `userType`, `principalType` (None, User, Group, or App), and `dataflowUserAccessRight` (None, Read, ReadWrite, ReadReshare, or Owner). This is a read-only call: it changes no tenant state and takes no optional parameters beyond the dataflow id in the path.

## Who can call it and at what scope

This is a tenant-admin operation: the caller must be a Fabric/Power BI administrator, or authenticate using a service principal, and the results span the whole tenant rather than only dataflows the caller personally has access to. When authenticating with a standard delegated admin access token, the caller needs the delegated scope Tenant.Read.All or Tenant.ReadWrite.All; that scope must not be present when authenticating via a service principal, and any service principal used must not have admin-consent-required Power BI permissions configured in the Azure portal.

## Limitations

Maximum 200 requests per hour. No pagination behavior is stated for this operation.
