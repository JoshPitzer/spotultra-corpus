---
plane: Fabric
spotultra_id: "789"
operation_id: Items_GetShare
capability: shares/share/get
method: GET
path: /v1/workspaces/{workspaceId}/shares/{shareId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 789 — Items_GetShare

## 1. Getting the invitation URL

After adding assets to a new share with fabric/846, a producer calls this operation to read `properties.invitationUrl`, which appears once the share has content, and sends it to the consumer.

## 2. Checking status

A consumer reports they lost access. The producer calls this operation and sees `shareStatus` `Expired`, so they update the share's policies with fabric/846.

## 3. Confirming a change

After replacing a share's recipients with fabric/846, an engineer calls this operation to check that `shareVersion` has moved on.
