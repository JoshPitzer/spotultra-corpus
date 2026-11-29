---
plane: Fabric
spotultra_id: "67"
operation_id: ExternalDataSharesRecipient_AcceptExternalDataShareInvitation
capability: external-data-shares/share-invitations/accept
method: POST
path: /v1/externalDataShares/invitations/{invitationId}/accept
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 67 — ExternalDataSharesRecipient_AcceptExternalDataShareInvitation

## Use this when

- You've reviewed an external data share invitation and are ready to bring the shared data into your own tenant.
- You want to accept a data share and immediately have OneLake shortcuts created that point at the shared folders or tables.
- You need to route shared external data into a specific Lakehouse or other item in one of your workspaces.
- You want to name the resulting shortcuts yourself as part of accepting the share.
- You're onboarding a partner organization's shared dataset and need it connected into your own data estate.
