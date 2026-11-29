---
plane: Fabric
spotultra_id: "731"
operation_id: Connections_DeleteConnection
capability: connections/admin-connections/delete
method: DELETE
path: /v1/admin/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 731 — Connections_DeleteConnection

## Commonly confused with

### Fabric 18 — Connections_DeleteConnection

The non-admin delete needs owner permission on the connection or admin on its gateway, with Connection.ReadWrite.All; the admin delete works on any connection with Tenant.ReadWrite.All.

Choose Fabric 18 when: you own the connection or administer its gateway and are not acting as tenant administrator.

### Fabric 732 — Connections_DeleteConnectionRoleAssignment

This removes one role assignment from the connection and leaves the connection in place.

Choose Fabric 732 when: only one principal's access should be revoked, not the whole connection.

### Fabric 70 — Gateways_DeleteGateway

Gateways_DeleteGateway removes a gateway, not an individual connection.

Choose Fabric 70 when: the gateway itself is being retired.
