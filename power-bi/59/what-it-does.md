---
plane: PowerBI
spotultra_id: "59"
operation_id: WidelySharedArtifacts_LinksSharedToWholeOrganization
capability: tenant-inventory-audit/tenant-audit-reads/widely-shared-links
method: GET
path: /v1.0/myorg/admin/widelySharedArtifacts/linksSharedToWholeOrganization
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 59 — WidelySharedArtifacts_LinksSharedToWholeOrganization

## Operation

GET `/v1.0/myorg/admin/widelySharedArtifacts/linksSharedToWholeOrganization` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of Power BI reports that have been shared with the entire organization through a sharing link, across the whole tenant. It is a way to see exactly which content has been made broadly accessible via this particular sharing mechanism, rather than shared to specific individuals or groups.

Each returned entry identifies the report, its access right, and who shared it — the `shareType` field on each entry confirms that the access came from an organization-wide link, and the `sharer` field names the person who created that link.

The result set is paged: when there are more entries than fit in a single response, a continuation token and URI are returned so the caller can retrieve the next chunk of the result set.

## What it returns or changes

The response is an `ArtifactAccessResponse` OData wrapper containing `artifactAccessEntities`, an array of `ArtifactAccessEntry` objects, plus `continuationUri` and `continuationToken` for paging. Each entry carries `artifactId`, `displayName`, `artifactType`, `accessRight`, `shareType` (confirming the access came from an organization-wide link), and `sharer` (the user who created the link). The only request parameter is the optional `continuationToken`, used to page through the full result set.

## Who can call it and at what scope

This is a tenant-admin operation under `/admin/`: it lists widely-shared reports for the whole tenant, not only content the calling user shared or can see. The caller must be a Fabric administrator, or authenticate using a service principal; delegated permissions are supported. The required scope is Tenant.Read.All or Tenant.ReadWrite.All.

## Limitations

Maximum 200 requests per hour. No other limitations are stated.
