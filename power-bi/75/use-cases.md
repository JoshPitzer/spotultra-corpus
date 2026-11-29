---
plane: PowerBI
spotultra_id: "75"
operation_id: Capacities_GetCapacities
capability: capacities/capacities/list
method: GET
path: /v1.0/myorg/capacities
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 75 — Capacities_GetCapacities

## 1. Listing accessible capacities via the Power BI API

A developer building on the Power BI REST API surface wants to show a user which capacities they can access, along with each one's access right. This operation returns that caller-scoped list directly from `api.powerbi.com`.

## 2. Checking assign rights before workspace creation

A person wants to know which capacities they have Assign or Admin rights on before creating a new workspace and assigning it to a capacity. The `capacityUserAccessRight` field on each returned capacity answers that directly.

## 3. Service principal profile capacity check

An embedded-analytics application, authenticating as a service principal profile, needs to confirm which capacities that profile has permission on before assigning a workspace programmatically. This operation returns exactly that caller-scoped list.
