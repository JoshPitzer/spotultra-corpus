---
plane: PowerBI
spotultra_id: "57"
operation_id: Users_GetUserArtifactAccessAsAdmin
capability: user-access/user-access/list-artifact-access
method: GET
path: /v1.0/myorg/admin/users/{userId}/artifactAccess
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 57 — Users_GetUserArtifactAccessAsAdmin

## Operation

GET `/v1.0/myorg/admin/users/{userId}/artifactAccess` — PowerBI plane, `api.powerbi.com`.

## What it does

This is a tenant-admin operation (its path contains `/admin/`): it returns the list of Power BI items — such as reports, dashboards, datasets, dataflows, apps, workspaces, or capacities — that a specified user has access to, tenant-wide, not limited to items the calling administrator can see themselves. The target user is identified by graph ID or user principal name, including guest users.

The result set can be narrowed to specific item types with the `artifactTypes` query parameter (a comma-separated list), and it supports paging through large result sets with a `continuationToken`.

## What it returns or changes

The response is an `ArtifactAccessResponse` containing an `artifactAccessEntities` array. Each entry includes the item's `artifactId`, `displayName`, `artifactType` (Report, PaginatedReport, Dashboard, Dataset, Dataflow, PersonalGroup, Group, Workspace, Capacity, or App), and the `accessRight` the user holds on it. For widely shared artifacts, entries can also include `shareType` and `sharer`. A `continuationUri` and `continuationToken` are included when more results remain.

## Who can call it and at what scope

This is a tenant-admin operation: results cover Power BI items across the entire tenant that the specified target user can access, not items scoped to the calling administrator's own access. The caller must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. The required scope is Tenant.Read.All or Tenant.ReadWrite.All.

## Limitations

Maximum 200 requests per hour.

## Continuation handling

SpotUltra manages continuation using the response token while retaining this operation's public origin and path. The contract directs the executor to URL-decode the token once and enclose it in single quotes before query encoding. A continuation URI on another origin is not followed. An empty page with a continuation token is not a complete empty result.

The filter is sent on the initial request. The existing token-only policy sends only the continuation token on later requests. A registered `Report` filter control completed without a second page; preservation of filter semantics across several pages remains unverified and must be checked before claiming filtered enumeration complete.
