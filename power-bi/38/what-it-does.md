---
plane: PowerBI
spotultra_id: "38"
operation_id: Groups_GetUnusedArtifactsAsAdmin
capability: tenant-inventory-audit/admin-groups/unused-artifacts
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/unused
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 38 — Groups_GetUnusedArtifactsAsAdmin

## Operation

GET `/v1.0/myorg/admin/groups/{groupId}/unused` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns a list of datasets, reports, and dashboards that have not been used within 30 days for the specified workspace, as a tenant administrator. It reports on stale content inside a single, already-identified workspace, rather than returning information about the workspace itself or about workspaces across the tenant. The documentation marks this as a preview API call.

The result set can be large, so an optional `continuationToken` query parameter, taken from a previous response, retrieves the next chunk of results.

## What it returns or changes

The response is an `UnusedArtifactsResponse` containing `unusedArtifactEntities`, an array where each entry carries `artifactId`, `displayName`, and `artifactType`, and optionally `artifactSizeInMB`, `createdDateTime`, and `lastAccessedDateTime`. The response also carries `continuationUri` and `continuationToken` for retrieving further pages when the result set is chunked. This is a read: it changes no tenant state.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, under the `/admin/` path. It reports on one specific workspace, identified by `groupId`, but the authority to see this data comes from tenant administrative rights rather than membership in that workspace. The user must be a Fabric administrator, or authenticate using a service principal; delegated permissions are supported. The required delegated scope is Tenant.Read.All or Tenant.ReadWrite.All.

## Limitations

Maximum 200 requests per hour. This is a preview API call.

## Continuation handling

SpotUltra manages continuation using the response token while retaining this operation's public origin and path. The contract directs the executor to URL-decode the token once and enclose it in single quotes before query encoding. A continuation URI on another origin is not followed. An empty page with a continuation token is not a complete empty result.
