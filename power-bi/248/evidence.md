---
plane: PowerBI
spotultra_id: "248"
operation_id: Imports_GetImports
capability: semantic-models/imports/list
method: GET
path: /v1.0/myorg/imports
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 248 — Imports_GetImports

## Spec source

`tools/sources/authoring/semantic-models/actions/imports.json` — the operation located by `"x-spotultra-spotultra-id": "248"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/imports.json` (spec record)

"Returns a list of imports from **My workspace**." (`paths["/v1.0/myorg/imports"]["get"].summary`)
Required Scope: "Dataset.ReadWrite.All or Dataset.Read.All" (`paths["/v1.0/myorg/imports"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/imports/get-imports

No "Permissions" section stating service principal support appears on this page, and no "Limitations" section appears either — both are present on the group-scoped sibling's page.
Interface: `GET https://api.powerbi.com/v1.0/myorg/imports`. No path or query parameters.
Responses: 200 OK returns an `Imports` object (same `Imports`/`Import` shape documented on the group-scoped page: `id`, `name`, `importState`, `reports`, `datasets`, `createdDateTime`, `updatedDateTime`, `error`).
The sample response additionally shows `connectionType` and `source` fields on the import object.
