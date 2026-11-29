---
plane: Fabric
spotultra_id: "109"
operation_id: Workspaces_ListGitConnections
capability: tenant-inventory-audit/admin-workspaces/discover-git-connections
method: GET
path: /v1/admin/workspaces/discoverGitConnections
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 109 — Workspaces_ListGitConnections

## Operation

GET `/v1/admin/workspaces/discoverGitConnections` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation discovers and returns the Git repository connections configured across workspaces in the tenant. Rather than returning workspace records themselves, it returns one entry per Git-connected workspace describing which Git provider that workspace is connected to and the details of that connection. Because a tenant can have many connected workspaces, the operation is paginated: each request returns up to 1,000 records, with a continuation token for retrieving the next batch.

## What it returns or changes

Each returned entry includes the connected workspace's id and its Git provider details. For Azure DevOps connections, the details include the organization name, project name, repository name, branch name, and directory path. For GitHub connections, the details include the owner name, repository name, branch name, directory path, and — for GitHub Enterprise with data-residency domains — the enterprise's custom `ghe.com` domain name. When more results remain, the response carries a `continuationToken` and `continuationUri` for the next page.

## Who can call it and at what scope

This is a Fabric tenant-admin operation under the `/admin/` path: it surfaces Git connections across every workspace in the tenant, not just workspaces the caller belongs to. The caller must be a Fabric administrator, or authenticate using a service principal. The required delegated scope is Tenant.Read.All or Tenant.ReadWrite.All. Supported identities are a user (holding Fabric administrator rights) or a service principal / managed identity.

## Limitations

Maximum 25 requests per minute. Up to 1,000 Git connections are returned per page; the `continuationToken`/`continuationUri` pair retrieves further pages. This API is part of a Preview release and is provided for evaluation and development purposes only; it isn't recommended for production use.
