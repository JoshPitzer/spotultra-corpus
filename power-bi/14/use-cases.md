---
plane: PowerBI
spotultra_id: "14"
operation_id: Admin_GetRefreshablesForCapacity
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/admin/capacities/{capacityId}/refreshables
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 14 — Admin_GetRefreshablesForCapacity

## 1. Checking one capacity's refresh health as a Fabric administrator

You're a Fabric administrator responding to a complaint about a specific capacity's refreshes. Supplying that capacity's id to this operation returns every refreshable in it, without pulling data for capacities that aren't relevant to the investigation.

## 2. Administrator access to a capacity you don't personally use

You need to check refresh reliability for a capacity you aren't a member of, but you hold Fabric-administrator rights. This operation lets you reach that capacity's refreshables under administrator scope rather than requiring standard capacity access.

## 3. Per-capacity refresh reporting

You maintain a report that breaks refresh statistics down capacity by capacity across the organization. Calling this operation once per capacity id gives you a clean per-capacity refreshables list to feed into that report.
