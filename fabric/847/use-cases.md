---
plane: Fabric
spotultra_id: "847"
operation_id: Items_CreateShareSubscription
capability: shares/share-subscription/create
method: POST
path: /v1/workspaces/{workspaceId}/shareSubscriptions
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 847 — Items_CreateShareSubscription

## 1. Accepting a partner share

A consumer receives an invitation URL by email and calls this operation with it and a display name. The call returns 202, so they poll fabric/91, then check with fabric/791 until `status` is `Active`.

## 2. Placing the subscription in a folder

A team finds its "External data" folder with fabric/303 and passes its id as `folderId`, so the new subscription lands there.

## 3. Handling a used invitation

An automation retries a create and gets `ShareInvitationAlreadyConsumed`. It lists subscriptions with fabric/790 to find the one the first attempt created instead of asking for a new invitation.
