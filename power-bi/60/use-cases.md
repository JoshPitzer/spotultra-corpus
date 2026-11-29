---
plane: PowerBI
spotultra_id: "60"
operation_id: WidelySharedArtifacts_PublishedToWeb
capability: tenant-inventory-audit/tenant-audit-reads/published-to-web
method: GET
path: /v1.0/myorg/admin/widelySharedArtifacts/publishedToWeb
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 60 — WidelySharedArtifacts_PublishedToWeb

## 1. Reviewing public web exposure

A tenant admin wants to know exactly which reports or dashboards anyone on the internet could view through publish-to-web, without needing a Power BI account. They pull the list of web-published items to see the full exposure at once.

## 2. Identifying who published an item publicly

A tenant admin notices a report is publicly viewable and wants to know who published it. They retrieve the list of web-published items and check the `sharer` field on the matching entry to find who did it.

## 3. Auditing before a data-exposure review

A tenant admin is preparing for a data-exposure review and needs a complete inventory of items published to the web across the tenant. They retrieve the full list, paging through the continuation token to capture every entry.
