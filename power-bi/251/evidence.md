---
plane: PowerBI
spotultra_id: "251"
operation_id: Imports_GetImport
capability: semantic-models/imports/get
method: GET
path: /v1.0/myorg/imports/{importId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 251 — Imports_GetImport

## Spec source

`tools/sources/authoring/semantic-models/actions/imports.json` — the operation located by `"x-spotultra-spotultra-id": "251"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/imports.json` (spec record)

"Returns the specified import from **My workspace**." (`paths["/v1.0/myorg/imports/{importId}"]["get"].summary`)
Required Scope: "Dataset.ReadWrite.All or Dataset.Read.All" (`paths["/v1.0/myorg/imports/{importId}"]["get"].description`)
`importId` (path, required, uuid): "The import ID" (`paths["/v1.0/myorg/imports/{importId}"]["get"].parameters[0].description`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/imports/get-import

No "Permissions" section stating service principal support appears on this page — the group-scoped sibling's page has one.
Interface: `GET https://api.powerbi.com/v1.0/myorg/imports/{importId}`.
Responses: 200 OK returns an `Import` object.
Three documented examples, matching the group-scoped page: a completed import (`importState` Succeeded, populated `datasets`/`reports`), a failed import (`importState` Failed, with an `error` object whose string `code` is, in the example, `DMTS_PowerBIDataMovementUserDatasourceExceededLimit`), and an in-progress import (`importState` Publishing, empty `datasets`/`reports`).

## Observed route scope

Independent live verification compared this individual route with named-workspace inventory and its group-scoped read for the same resource. The individual request succeeded for the verified named-workspace resource. The source summary describes My Workspace; the scope guidance records the observed additional acceptance without asserting arbitrary cross-workspace access. The successful response contract is unchanged.
