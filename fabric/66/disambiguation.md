---
plane: Fabric
spotultra_id: "66"
operation_id: ExternalDataSharesRecipient_GetExternalDataShareInvitationDetails
capability: external-data-shares/share-invitations/get
method: GET
path: /v1/externalDataShares/invitations/{invitationId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 66 — ExternalDataSharesRecipient_GetExternalDataShareInvitationDetails

## Commonly confused with

### Fabric 67 — ExternalDataSharesRecipient_AcceptExternalDataShareInvitation

This id retrieves a single external data share invitation's details by id — the provider tenant and shared paths — without changing anything (GET); Fabric 67 accepts the invitation on the recipient's behalf, creating OneLake shortcuts to the shared data in a specified workspace item (POST).

Choose Fabric 67 when: the invitation has already been reviewed and the goal is to accept it and create shortcuts to the shared data.
Choose this operation when: the goal is only to look up an invitation's details — who is sharing and what is being shared — before deciding whether to accept it.
