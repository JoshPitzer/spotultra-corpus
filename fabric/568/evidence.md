---
plane: Fabric
spotultra_id: "568"
operation_id: Items_CreateReport
capability: reports/reports/create
method: POST
path: /v1/workspaces/{workspaceId}/reports
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 568 — Items_CreateReport

## Spec source

`tools/sources/authoring/reports/actions/reports.json` — the operation located by `"x-spotultra-spotultra-id": "568"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/reports.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/reports"]["post"].description`)
Limitations: "To create a report item, the user must have the appropriate license." (`paths["/v1/workspaces/{workspaceId}/reports"]["post"].description`) (linking to Microsoft Fabric license types.)
Request Body (`CreateReportRequest`): `definition` (optional, `ReportDefinition`) — "The report public definition. Either `definition` or `creationPayload` is required. You can't use both at the same time." (`definitions["report.CreateReportRequest"].properties.definition.description`); `displayName` (True, string) — "The report display name. The display name must follow naming rules according to item type." (`definitions["report.CreateReportRequest"].properties.displayName.description`); `description` (optional, string, max 256 chars); `folderId` (optional, uuid) — if not specified the report is created with the workspace as its folder; `sensitivityLabelSettings` (optional); `creationPayload` (optional) — "The creation payload for creating a report connected to an existing semantic model. Either `definition` or `creationPayload` is required. You can't use both at the same time." (`definitions["report.CreateReportRequest"].properties.creationPayload.description`)
Creation modes: "Either `definition` or `creationPayload` is required. You can't use both at the same time." (`paths["/v1/workspaces/{workspaceId}/reports"]["post"].description`) The default response lists "MutuallyExclusiveProperties - The `definition` and `creationPayload` cannot both be provided." and "MissingRequiredProperty - Either `definition` or `creationPayload` must be provided." (`paths["/v1/workspaces/{workspaceId}/reports"]["post"].responses.default.description`) The spec copy records this rule on the operation as `x-spotultra-member-groups`, and the contract carries it as `body.member_groups`: a request composes only with exactly one of the two.

### https://learn.microsoft.com/en-us/rest/api/fabric/report/items/create-report

Creates a report in the specified workspace. This API supports long running operations (LRO).
Two creation modes, exactly one of which a request uses: a `definition` (its format is described in the linked report-definition article) or a `creationPayload` that references an existing semantic model. The page states the same rule in its opening text and in the request body table, where neither object is marked required, and lists the two error codes above for a request with neither or with both.
Required Delegated Scopes: `Report.ReadWrite.All` or `Item.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/reports`.
The `ReportDefinition` object requires a `parts` array of `ReportDefinitionPart` objects, each with `path`, `payload` (base64), and `payloadType` (`InlineBase64`). The sample request sends the required `displayName` and a `definition` whose `parts` follow this shape, with one part each for `definition.pbir`, `report.json` and `.platform`.
Responses: 201 Created returns the created `Report`. 202 Accepted indicates provisioning is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers. 429 Too Many Requests returns a `Retry-After` header. Other documented error codes: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`.

## Upstream change

The spec copy was brought to `report/swagger.json` paths["/workspaces/{workspaceId}/reports"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[definition.parts].required`
- `body.members[+creationPayload.semanticModelReference.itemId]`
- `body.members[+creationPayload.semanticModelReference.workspaceId]`
- `body.members[+creationPayload.semanticModelReference.referenceType]`
- `body.members[+creationPayload.semanticModelReference.variableReference]`
- `body.required_wrappers[-definition]`
- `body.required_wrappers[+creationPayload.semanticModelReference]`
- `body.discriminators`
- `response.variants[201].members[+logicalId]`
