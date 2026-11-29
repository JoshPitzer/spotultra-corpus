---
plane: Fabric
spotultra_id: "731"
operation_id: Connections_DeleteConnection
capability: connections/admin-connections/delete
method: DELETE
path: /v1/admin/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 731 — Connections_DeleteConnection

## Use this when

- I'm a Fabric administrator and must remove a connection that nobody with ownership is available to delete.
- A tenant cleanup found unused or non-compliant connections and I need to delete them centrally.
- A connection holds credentials that must be revoked immediately and its owner can't act.
- I'm automating governance under a service principal that deletes connections flagged by a policy review.
