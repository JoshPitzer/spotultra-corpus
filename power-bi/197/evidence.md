---
plane: PowerBI
spotultra_id: "197"
operation_id: Imports_GetImportInGroup
capability: semantic-models/imports/get
method: GET
path: /v1.0/myorg/groups/{groupId}/imports/{importId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 197 — Imports_GetImportInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/imports.json` — the operation located by `"x-spotultra-spotultra-id": "197"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/imports.json` (spec record)

"Returns the specified import from the specified workspace." (`paths["/v1.0/myorg/groups/{groupId}/imports/{importId}"]["get"].summary`)
Permissions: "This API call can be called by a service principal profile." (`paths["/v1.0/myorg/groups/{groupId}/imports/{importId}"]["get"].description`)
Required Scope: "Dataset.ReadWrite.All or Dataset.Read.All" (`paths["/v1.0/myorg/groups/{groupId}/imports/{importId}"]["get"].description`)
`groupId` (path, required, uuid): "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/imports/{importId}"]["get"].parameters[0].description`). `importId` (path, required, uuid): "The import ID" (`paths["/v1.0/myorg/groups/{groupId}/imports/{importId}"]["get"].parameters[1].description`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/imports/get-import-in-group

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/imports/{importId}`.
Responses: 200 OK returns an `Import` object.
The documented examples cover each `importState` value the contract allows (Succeeded, Failed, Publishing): a completed import with populated `datasets` and `reports` arrays, a failed import carrying an `error` object (`code` string, `details` array) with empty `datasets`/`reports`, and an in-progress import with empty `datasets`/`reports`.
