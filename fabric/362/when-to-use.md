---
plane: Fabric
spotultra_id: "362"
operation_id: ExternalDataSharesProvider_GetExternalDataShare
capability: external-data-shares/external-data-shares/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 362 — ExternalDataSharesProvider_GetExternalDataShare

## Use this when

- I already know the ID of a specific external data share and want its full details.
- I want to check whether a particular external data share is still pending, active, revoked, or expired.
- I need to see exactly which paths and which recipient a specific external data share covers.
- I want to confirm an external recipient's invitation URL or the tenant that accepted the share.
- I'm following up on a single external data share and need its current details before deciding whether to revoke or delete it.
