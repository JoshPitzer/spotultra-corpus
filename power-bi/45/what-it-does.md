---
plane: PowerBI
spotultra_id: "45"
operation_id: Pipelines_GetPipelinesAsAdmin
capability: deployment-lifecycle/deployment-pipelines/list-as-admin
method: GET
path: /v1.0/myorg/admin/pipelines
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 45 — Pipelines_GetPipelinesAsAdmin

## Operation

GET `/v1.0/myorg/admin/pipelines` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the deployment pipelines that exist across the whole organization's tenant, not just the ones the calling identity personally has access to. It's the administrative view of deployment pipelines, intended for someone who needs visibility into every pipeline regardless of who created it or who has been granted access to it. Optionally, it can expand each pipeline's stages, its assigned users, or filter to only orphaned pipelines — those with no users assigned.

## What it returns or changes

It changes nothing — this is a read-only call. Each entry returns `id`, `displayName`, and `description`. Setting `$expand=stages` additionally returns each pipeline's stages (`order`, `workspaceId`, `workspaceName`). Setting `$expand=users` additionally returns each pipeline's assigned users, each with `identifier`, `accessRight`, and `principalType`. `$filter` supports only filtering to orphaned deployment pipelines (pipelines with no users assigned); other filter expressions return unfiltered results. `$top` (1–5000) and `$skip` control paging.

## Who can call it and at what scope

Results are tenant-wide: the operation returns deployment pipelines across the whole organization, not limited to the caller's own pipelines. It requires either that the caller has administrator rights, or that the caller authenticates using a service principal. It requires the scope Tenant.Read.All or Tenant.ReadWrite.All.

## Limitations

Maximum 200 requests per hour. `$top` must be between 1 and 5000. `$filter` only supports the orphaned-pipelines condition; other filter expressions are silently ignored and the results returned unfiltered.
