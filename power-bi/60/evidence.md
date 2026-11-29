---
plane: PowerBI
spotultra_id: "60"
operation_id: WidelySharedArtifacts_PublishedToWeb
capability: tenant-inventory-audit/tenant-audit-reads/published-to-web
method: GET
path: /v1.0/myorg/admin/widelySharedArtifacts/publishedToWeb
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 60 — WidelySharedArtifacts_PublishedToWeb

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/tenant-audit-reads.json` — the operation located by `"x-spotultra-spotultra-id": "60"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/tenant-audit-reads.json` (spec record)

Returns a list of Power BI items (such as reports or dashboards) that are published to the web. (`paths["/v1.0/myorg/admin/widelySharedArtifacts/publishedToWeb"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. (`paths["/v1.0/myorg/admin/widelySharedArtifacts/publishedToWeb"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/widelySharedArtifacts/publishedToWeb"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/widelySharedArtifacts/publishedToWeb"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/widely-shared-artifacts-published-to-web

Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/widelySharedArtifacts/publishedToWeb`, with an optional `continuationToken` query parameter to get the next chunk of the result set.
Response `ArtifactAccessResponse` (an OData response wrapper) contains `artifactAccessEntities` (array of `ArtifactAccessEntry`), `continuationUri`, and `continuationToken`.
Each `ArtifactAccessEntry` carries `artifactId`, `displayName`, `artifactType`, `accessRight`, `shareType` (the type of how access is given — only available for widely shared artifacts APIs), and `sharer` (the user who published the item).
Sample response shows `artifactAccessEntities` entries carrying the always-present `artifactId`, `displayName`, `artifactType` and `accessRight` plus `shareType` and a `sharer` identifying the user who published the item to the web.
