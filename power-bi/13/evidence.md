---
plane: PowerBI
spotultra_id: "13"
operation_id: Admin_PatchCapacityAsAdmin
capability: capacities/patch-capacity-as-admin/patch-as-admin
method: PATCH
path: /v1.0/myorg/admin/capacities/{capacityId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 13 — Admin_PatchCapacityAsAdmin

## Spec source

`tools/sources/authoring/capacities/actions/patch-capacity-as-admin.json` — the operation located by `"x-spotultra-spotultra-id": "13"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/patch-capacity-as-admin.json` (spec record)

Changes specific capacity information. Currently, this API call only supports changing the capacity's encryption key. (`paths["/v1.0/myorg/admin/capacities/{capacityId}"]["patch"].summary`)
Permissions: the user must be a Fabric administrator. (`paths["/v1.0/myorg/admin/capacities/{capacityId}"]["patch"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/capacities/{capacityId}"]["patch"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/capacities/{capacityId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/patch-capacity-as-admin

Interface: `PATCH https://api.powerbi.com/v1.0/myorg/admin/capacities/{capacityId}`, where `capacityId` is a required path parameter (string, uuid) — the capacity ID.
Request body `CapacityPatchRequest` contains `tenantKeyId` (string, uuid) — the ID of the encryption key.
Responses: 200 OK, with no described response body.
