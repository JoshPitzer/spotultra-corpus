---
plane: PowerBI
spotultra_id: "75"
operation_id: Capacities_GetCapacities
capability: capacities/capacities/list
method: GET
path: /v1.0/myorg/capacities
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 75 — Capacities_GetCapacities

## Spec source

`tools/sources/authoring/capacities/actions/capacities.json` — the operation located by `"x-spotultra-spotultra-id": "75"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/capacities.json` (spec record)

"Returns a list of capacities that the user has access to." (`paths["/v1.0/myorg/capacities"]["get"].summary`)
Permissions: "This API call can be called by a service principal profile. For more information see: Service principal profiles in Power BI Embedded. The profile creator must have capacity permissions." (`paths["/v1.0/myorg/capacities"]["get"].description`)
Required Scope: "Capacity.Read.All or Capacity.ReadWrite.All" (`paths["/v1.0/myorg/capacities"]["get"].description`)
Response 200 returns a `Capacities` object ("OData response wrapper for a Power BI capacity list" (`definitions["Capacities"].description`)) with a `value` array of `Capacity` items ("A Power BI capacity" (`definitions["Capacity"].description`)), each with `id`, `displayName`, `admins`, `sku`, `state`, `region`, `capacityUserAccessRight` ("The access right a user has on the capacity" (`definitions["Capacity"].properties.capacityUserAccessRight.description`)).
`capacityUserAccessRight` enumeration values: None ("User doesn't have access to the capacity" (`definitions["Capacity"].properties.capacityUserAccessRight["x-ms-enum"].values[0].description`)), Assign ("User has contributor rights and can assign workspaces to the capacity" (`definitions["Capacity"].properties.capacityUserAccessRight["x-ms-enum"].values[1].description`)), Admin ("User has administrator rights on the capacity" (`definitions["Capacity"].properties.capacityUserAccessRight["x-ms-enum"].values[2].description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/capacities/get-capacities

Interface: `GET https://api.powerbi.com/v1.0/myorg/capacities`.
