---
plane: Fabric
spotultra_id: "66"
operation_id: ExternalDataSharesRecipient_GetExternalDataShareInvitationDetails
capability: external-data-shares/share-invitations/get
method: GET
path: /v1/externalDataShares/invitations/{invitationId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 66 — ExternalDataSharesRecipient_GetExternalDataShareInvitationDetails

## Use this when

- You received an external data share invitation and want to see who is sharing data with you before doing anything with it.
- You need to confirm which folders or tables are included in a data share invitation before accepting it.
- You want to verify the sending organization's identity — its display name and verified domain — before trusting an external data share.
- You're preparing to accept an external data share and need the path IDs of the shared content first.
- You want to review the details of an invitation without committing to accepting it yet.
