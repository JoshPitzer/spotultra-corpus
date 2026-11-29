---
plane: PowerBI
spotultra_id: "8"
operation_id: Apps_GetAppUsersAsAdmin
capability: user-access/artifact-users/app
method: GET
path: /v1.0/myorg/admin/apps/{appId}/users
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 8 — Apps_GetAppUsersAsAdmin

## Operation

GET `/v1.0/myorg/admin/apps/{appId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This is a tenant-admin operation under `/admin/` that returns the full list of users, groups, and service principals ("apps" in the principal-type sense) that currently hold an access-right entry on a specific Power BI app, identified by its app ID. It works for any app in the tenant, regardless of who created it or which workspace it was published from — it is not limited to apps the caller personally owns or was shared.

For each principal it lists, the response reports the principal's display name, email address, identifier, a Microsoft Graph identifier (`graphId`, available only through admin APIs like this one), the principal type, and the exact access right granted for the app — ranging from no access through combinations of Read, Write, Reshare, Explore, and Copy, up to the full "All" right.

Because it is an admin API, it does not depend on the caller having been granted access to the app itself; the caller's authority comes from their administrator role or service-principal authentication instead.

## What it returns or changes

The response is an OData-wrapped array (`AppUsers`) where each entry (`AppUser`) reports `displayName`, `emailAddress`, `identifier`, `graphId`, `principalType` (None, User, Group, or App), and `appUserAccessRight` (one of None, Read, ReadWrite, ReadReshare, ReadWriteReshare, ReadExplore, ReadCopy, ReadExploreCopy, ReadReshareExplore, ReadReshareExploreCopy, ReadWriteExplore, ReadWriteReshareExplore, ReadWriteExploreCopy, ReadReshareCopy, or All). This is a read-only call: it changes no tenant state and takes no optional parameters beyond the app id in the path.

## Who can call it and at what scope

This is a tenant-admin operation: the caller must be a Fabric/Power BI administrator, or authenticate using a service principal, and the results span the whole tenant rather than only apps the caller personally has access to. When authenticating with a standard delegated admin access token, the caller needs the delegated scope Tenant.Read.All or Tenant.ReadWrite.All; that scope must not be present when authenticating via a service principal, and any service principal used must not have admin-consent-required Power BI permissions configured in the Azure portal.

## Limitations

Maximum 200 requests per hour. No pagination behavior is stated for this operation.
