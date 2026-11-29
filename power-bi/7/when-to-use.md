---
plane: PowerBI
spotultra_id: "7"
operation_id: Apps_GetAppsAsAdmin
capability: tenant-inventory-audit/admin-apps/list
method: GET
path: /v1.0/myorg/admin/apps
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 7 — Apps_GetAppsAsAdmin

## Use this when

- You need a complete inventory of every Power BI app installed across the organization, not just the ones you published.
- You want to know who published a particular app and which workspace it's associated with.
- You're checking when an app was last updated as part of a tenant-wide review.
- You need to page through the organization's full list of apps because there are more than fit in one request.
- You're auditing the tenant's app landscape and need each app's name, description, and publisher in one place.
