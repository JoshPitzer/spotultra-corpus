---
plane: PowerBI
spotultra_id: "44"
operation_id: InformationProtection_SetLabelsAsAdmin
capability: information-protection/sensitivity-labels/set
method: POST
path: /v1.0/myorg/admin/informationprotection/setLabels
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 44 — InformationProtection_SetLabelsAsAdmin

## Spec source

`tools/sources/authoring/information-protection/actions/sensitivity-labels.json` — the operation located by `"x-spotultra-spotultra-id": "44"` on the power-bi plane.

## Documentation sources

### `tools/sources/authoring/information-protection/actions/sensitivity-labels.json` (spec record)

Set sensitivity labels on Power BI items (such as reports or dashboards) by item ID. (`paths["/v1.0/myorg/admin/informationprotection/setLabels"]["post"].summary`)
Permissions: the user must be a Fabric administrator; the admin user and the delegated user (if provided) must have sufficient usage rights to set labels. (`paths["/v1.0/myorg/admin/informationprotection/setLabels"]["post"].description`)
Required Scope: Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/informationprotection/setLabels"]["post"].description`)
Limitations: maximum 25 requests per hour; each request can update up to 2,000 Power BI items. (`paths["/v1.0/myorg/admin/informationprotection/setLabels"]["post"].description`)
`labelId`: "The label ID, which must be in the user's label policy." (`definitions["InformationProtectionChangeLabelDetails"].properties.labelId.description`)
`assignmentMethod`: `Standard` — "The label was set by an automated process (default value)" (`definitions["InformationProtectionChangeLabelDetails"].properties.assignmentMethod["x-ms-enum"].values[0].description`); `Priviledged` — "The label was set manually" (`definitions["InformationProtectionChangeLabelDetails"].properties.assignmentMethod["x-ms-enum"].values[1].description`)
`delegatedUser`: "Delegated user details. The user must be an existing user in Power BI and Azure AAD, and must have signed in to Power BI during the last three months." (`definitions["DelegatedUser"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/information-protection-set-labels-as-admin

To set a sensitivity label, the admin user or the delegated user (if provided) must have the label included in their label policy.
Endpoint: POST https://api.powerbi.com/v1.0/myorg/admin/informationprotection/setLabels.
Request body: two members are required — `artifacts`, holding separate lists per item type (dashboards, reports, datasets, dataflows), and `labelId` — and two are optional, `assignmentMethod` (`Standard` or `Priviledged`) and `delegatedUser`; the constraints on `labelId` and on the delegated user, and the meaning of each `assignmentMethod` value, are quoted from the spec above. `delegatedUser` lets a Fabric admin apply a label in another organization member's name: the label's issuer is that member, not the admin who made the call.
Response (InformationProtectionChangeLabelResponse) echoes the four item-type lists, each item carrying an id and a status: Succeeded, Failed, FailedToGetUsageRights, InsufficientUsageRights, or NotFound.
