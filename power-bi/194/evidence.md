---
plane: PowerBI
spotultra_id: "194"
operation_id: Imports_GetImportsInGroup
capability: semantic-models/imports/list
method: GET
path: /v1.0/myorg/groups/{groupId}/imports
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 194 — Imports_GetImportsInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/imports.json` — the operation located by `"x-spotultra-spotultra-id": "194"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/imports.json` (spec record)

"Returns a list of imports from the specified workspace." (`paths["/v1.0/myorg/groups/{groupId}/imports"]["get"].summary`)
Permissions: "This API call can be called by a service principal profile. For more information see: Service principal profiles in Power BI Embedded." (`paths["/v1.0/myorg/groups/{groupId}/imports"]["get"].description`)
Required Scope: "Dataset.ReadWrite.All or Dataset.Read.All" (`paths["/v1.0/myorg/groups/{groupId}/imports"]["get"].description`)
Limitations: "Importing Power BI .pbix files from OneDrive isn't supported." (`paths["/v1.0/myorg/groups/{groupId}/imports"]["get"].description`)
`groupId` (path, required, string uuid): "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/imports"]["get"].parameters[0].description`).
`Imports` fields: `@odata.context`, `value` (array of `Import`, "The import collection" (`definitions["Imports"].properties.value.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/imports/get-imports-in-group

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/imports`.
Responses: 200 OK returns an `Imports` object.
`Import` fields (per the Definitions section): `id` (uuid), `name`, `importState` (enum: Failed, Publishing, Succeeded), `reports` (array of `Report`), `datasets` (array of `Dataset`), `createdDateTime`, `updatedDateTime`, `error` (`ImportError`).
The sample response for this operation additionally shows `connectionType` and `source` fields on the import object, though those two are not listed among the `Import` object's own Definitions-section properties.
