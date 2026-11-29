---
plane: Fabric
spotultra_id: "364"
operation_id: ExternalDataSharesProvider_RevokeExternalDataShare
capability: external-data-shares/external-data-shares/revoke
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 364 — ExternalDataSharesProvider_RevokeExternalDataShare

## 1. Ending a completed engagement

A Lakehouse owner shared a folder with an external partner for the duration of a project, and the project has now wrapped up. Revoking the external data share ends the partner's access to that folder while keeping the share's record on the item for reference.

## 2. Correcting an overly broad share

An item owner realizes an external data share was created with a recipient who shouldn't have had access at all. Revoking the share on the item they own immediately stops that recipient from reaching the shared paths.

## 3. Responding to a recipient-side concern

A collaborator with reshare permission on an item learns that an external recipient's environment may have been compromised, and wants to cut off that recipient's access to the item's data right away. Revoking the specific external data share ends the access without needing tenant administrator involvement.
