---
plane: Fabric
spotultra_id: "907"
operation_id: Items_Initialize_Share_(beta)
capability: shares/share/initialize-share
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/initializeShare?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 907 — Items_Initialize_Share_(beta)

## 1. Setting up a new share

A producer creates an empty share with fabric/844, then calls this operation with two lakehouses, a partner's user principal name and an expiration at the end of the quarter. The response's `invitationUrl` is sent to the partner.

## 2. Long-running initialization

The call returns 202. The automation polls fabric/91 until the operation succeeds and reads the initialized share with fabric/92.

## 3. Share already initialized

A second run of a provisioning script fails with `ShareAlreadyInitialized`. The script switches to fabric/905 and fabric/908 to add only what is missing.
