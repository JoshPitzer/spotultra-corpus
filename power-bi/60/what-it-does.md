---
plane: PowerBI
spotultra_id: "60"
operation_id: WidelySharedArtifacts_PublishedToWeb
capability: tenant-inventory-audit/tenant-audit-reads/published-to-web
method: GET
path: /v1.0/myorg/admin/widelySharedArtifacts/publishedToWeb
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 60 — WidelySharedArtifacts_PublishedToWeb

## Operation

GET `/v1.0/myorg/admin/widelySharedArtifacts/publishedToWeb` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of Power BI items — such as reports or dashboards — that have been published to the web across the whole tenant. Publishing to the web makes an item viewable by anyone with the link, without requiring a Power BI account, so this is a way to see exactly which content has been exposed this way.

Each returned entry identifies the item, its type, and who published it — the `shareType` field on each entry confirms the exposure came from publish-to-web, and the `sharer` field names the person who published it.

The result set is paged: when there are more entries than fit in a single response, a continuation token and URI are returned so the caller can retrieve the next chunk of the result set.

## What it returns or changes

The response is an `ArtifactAccessResponse` OData wrapper containing `artifactAccessEntities`, an array of `ArtifactAccessEntry` objects, plus `continuationUri` and `continuationToken` for paging. Each entry carries `artifactId`, `displayName`, `artifactType`, `accessRight`, `shareType` (confirming the exposure came from publish-to-web), and `sharer` (the user who published the item). The only request parameter is the optional `continuationToken`, used to page through the full result set.

## Who can call it and at what scope

This is a tenant-admin operation under `/admin/`: it lists web-published items for the whole tenant, not only items the calling user published or can see. The caller must be a Fabric administrator, or authenticate using a service principal; delegated permissions are supported. The required scope is Tenant.Read.All or Tenant.ReadWrite.All.

## Limitations

Maximum 200 requests per hour. No other limitations are stated.
