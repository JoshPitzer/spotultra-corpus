---
plane: PowerBI
spotultra_id: "59"
operation_id: WidelySharedArtifacts_LinksSharedToWholeOrganization
capability: tenant-inventory-audit/tenant-audit-reads/widely-shared-links
method: GET
path: /v1.0/myorg/admin/widelySharedArtifacts/linksSharedToWholeOrganization
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 59 — WidelySharedArtifacts_LinksSharedToWholeOrganization

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/tenant-audit-reads.json` — the operation located by `"x-spotultra-spotultra-id": "59"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/tenant-audit-reads.json` (spec record)

Returns a list of Power BI reports that are shared with the whole organization through links. (`paths["/v1.0/myorg/admin/widelySharedArtifacts/linksSharedToWholeOrganization"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. (`paths["/v1.0/myorg/admin/widelySharedArtifacts/linksSharedToWholeOrganization"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/widelySharedArtifacts/linksSharedToWholeOrganization"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/widelySharedArtifacts/linksSharedToWholeOrganization"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/widely-shared-artifacts-links-shared-to-whole-organization

Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/widelySharedArtifacts/linksSharedToWholeOrganization`, with an optional `continuationToken` query parameter to get the next chunk of the result set.
Response `ArtifactAccessResponse` (an OData response wrapper) contains `artifactAccessEntities` (array of `ArtifactAccessEntry`), `continuationUri`, and `continuationToken`.
Each `ArtifactAccessEntry` carries `artifactId`, `displayName`, `artifactType`, `accessRight`, `shareType` (the type of how access is given — only available for widely shared artifacts APIs), and `sharer` (the user who shared the item).
Sample response shows `artifactAccessEntities` entries carrying the always-present `artifactId`, `displayName`, `artifactType` and `accessRight` plus `shareType` and a `sharer` identifying the user who created the organization-wide link.
