---
plane: PowerBI
spotultra_id: "131"
operation_id: Gateways_DeleteDatasourceUser
capability: user-access/datasource-users/delete
method: DELETE
path: /v1.0/myorg/gateways/{gatewayId}/datasources/{datasourceId}/users/{emailAdress}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 131 — Gateways_DeleteDatasourceUser

## 1. Offboarding a user from a gateway data source

An employee leaves the team, and the gateway admin needs to make sure they can no longer use the on-premises data source they previously had access to. Removing that user's email address from the data source's user list revokes their access.

## 2. Revoking a service principal's access after a project ends

An application's service principal was previously granted access to a gateway data source for a project that has since ended. Removing the service principal's object ID from the data source deletes its access entirely.

## 3. Cleaning up a stale service principal profile's access

A Power BI Embedded multi-tenancy solution retires a specific customer profile that no longer needs to query a gateway data source. Removing that profile's access using its `profileId` clears the stale permission.
