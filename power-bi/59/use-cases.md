---
plane: PowerBI
spotultra_id: "59"
operation_id: WidelySharedArtifacts_LinksSharedToWholeOrganization
capability: tenant-inventory-audit/tenant-audit-reads/widely-shared-links
method: GET
path: /v1.0/myorg/admin/widelySharedArtifacts/linksSharedToWholeOrganization
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 59 — WidelySharedArtifacts_LinksSharedToWholeOrganization

## 1. Reviewing organization-wide sharing exposure

A tenant admin wants to know exactly which reports anyone in the company could open via a sharing link, regardless of who created that link. They pull the list of reports shared to the whole organization to see the full exposure at once.

## 2. Identifying who created a broad sharing link

A tenant admin notices a sensitive-looking report is broadly accessible and wants to know who set that up. They retrieve the list of organization-wide shared links and check the `sharer` field on the matching entry to find who created it.

## 3. Auditing before a security review

A tenant admin is preparing for a security review and needs a complete inventory of reports shared with the whole organization through links, including each report's access right. They retrieve the full list, paging through the continuation token to capture every entry.
