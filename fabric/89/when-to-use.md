---
plane: Fabric
spotultra_id: "89"
operation_id: ExternalDataSharesProvider_ListExternalDataShares
capability: external-data-shares/external-data-shares/list
method: GET
path: /v1/admin/items/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 89 — ExternalDataSharesProvider_ListExternalDataShares

## Use this when

- I'm a Fabric administrator and need to see every external data share across the whole tenant, not just the ones in a workspace I own.
- I want a tenant-wide inventory of who outside the organization currently has, or has ever had, access through an external data share.
- I need to check whether any external data shares are still pending acceptance anywhere in the tenant.
- I'm running a periodic security or compliance review of external data sharing activity across all workspaces.
- I need to find every revoked or expired external data share on record for the tenant, alongside the active ones.
- I want to confirm, tenant-wide, that no unexpected external data shares exist before enabling or disabling the external data sharing setting.
