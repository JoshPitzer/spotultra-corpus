---
plane: PowerBI
spotultra_id: "43"
operation_id: InformationProtection_RemoveLabelsAsAdmin
capability: information-protection/sensitivity-labels/remove
method: POST
path: /v1.0/myorg/admin/informationprotection/removeLabels
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 43 — InformationProtection_RemoveLabelsAsAdmin

## Spec source

`tools/sources/authoring/information-protection/actions/sensitivity-labels.json` — the operation located by `"x-spotultra-spotultra-id": "43"` on the power-bi plane.

## Documentation sources

### `tools/sources/authoring/information-protection/actions/sensitivity-labels.json` (spec record)

Remove sensitivity labels from Power BI items (such as reports or dashboards) by item ID. (`paths["/v1.0/myorg/admin/informationprotection/removeLabels"]["post"].summary`)
Permissions: the user must be a Fabric administrator; the admin user must have sufficient usage rights to delete labels. (`paths["/v1.0/myorg/admin/informationprotection/removeLabels"]["post"].description`)
Required Scope: Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/informationprotection/removeLabels"]["post"].description`)
Limitations: maximum 25 requests per hour; each request can update up to 2,000 Power BI items. (`paths["/v1.0/myorg/admin/informationprotection/removeLabels"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/information-protection-remove-labels-as-admin

Endpoint: POST https://api.powerbi.com/v1.0/myorg/admin/informationprotection/removeLabels.
Request body accepts up to four item-type lists: dashboards, reports, datasets, dataflows, each a list of item IDs.
Response (InformationProtectionChangeLabelResponse) echoes the same four lists, each item carrying an id and a status: Succeeded, Failed, FailedToGetUsageRights, InsufficientUsageRights, or NotFound.
