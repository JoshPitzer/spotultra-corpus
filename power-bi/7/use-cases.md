---
plane: PowerBI
spotultra_id: "7"
operation_id: Apps_GetAppsAsAdmin
capability: tenant-inventory-audit/admin-apps/list
method: GET
path: /v1.0/myorg/admin/apps
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 7 — Apps_GetAppsAsAdmin

## 1. Taking inventory of tenant-wide apps

A tenant admin wants a full picture of every Power BI app installed across the organization, including ones they did not publish themselves. They request the list of apps with a `$top` value large enough to capture the tenant's app count in one view.

## 2. Finding who published a given app

A tenant admin is asked which team is responsible for a particular installed app. They list the organization's apps and check the `publishedBy` field on the matching entry to identify the publisher.

## 3. Paging through a large app catalog

A tenant admin's organization has more installed apps than fit in a single request. They page through the full list using `$top` and `$skip` together to retrieve every app record in the tenant.
