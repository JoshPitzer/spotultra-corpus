---
plane: PowerBI
spotultra_id: "123"
operation_id: Gateways_GetDatasources
capability: gateways/gateway-datasources/list
method: GET
path: /v1.0/myorg/gateways/{gatewayId}/datasources
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 123 — Gateways_GetDatasources

## 1. Auditing a gateway before decommissioning it

A gateway administrator plans to retire an on-premises gateway and needs to know exactly what depends on it first. Listing the gateway's data sources gives them the complete set of registered connections, so they can confirm each one is either no longer needed or has been re-pointed to a replacement gateway before shutting the old one down.

## 2. Building an inventory of gateway connections

An administrator wants a report of which data sources are configured on a given gateway, including their type and credential type, to keep documentation of the organization's on-premises connectivity current. This operation returns that full list in one call, keyed to the gateway.

## 3. Finding a data source's ID to manage it further

A gateway admin knows the name of a data source but not its ID, and needs the ID to check its status or update its credentials. Listing the gateway's data sources surfaces the ID alongside the name, letting them identify the exact data source to act on next.
