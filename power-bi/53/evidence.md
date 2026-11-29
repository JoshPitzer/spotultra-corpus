---
plane: PowerBI
spotultra_id: "53"
operation_id: Reports_GetReportUsersAsAdmin
capability: user-access/artifact-users/report
method: GET
path: /v1.0/myorg/admin/reports/{reportId}/users
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 53 — Reports_GetReportUsersAsAdmin

## Spec source

`tools/sources/authoring/user-access/actions/artifact-users.json` — the operation located by `"x-spotultra-spotultra-id": "53"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/artifact-users.json` (spec record)

Returns a list of users that have access to the specified report. (`paths["/v1.0/myorg/admin/reports/{reportId}/users"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. Delegated permissions are supported. (`paths["/v1.0/myorg/admin/reports/{reportId}/users"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/reports/{reportId}/users"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/reports/{reportId}/users"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/reports-get-report-users-as-admin

When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/reports/{reportId}/users`.
URI parameter: `reportId` (path, required, string, uuid) — the report ID.
Response `ReportUsers` (OData wrapper) contains `@odata.context` and `value` (array of `ReportUser`).
`ReportUser` fields: `displayName`, `emailAddress`, `graphId` (identifier of the principal in Microsoft Graph, only available for admin APIs), `identifier`, `principalType`, `profile`, `reportUserAccessRight`, `userType`.
`ReportUserAccessRight` enum: None, Read, ReadWrite, ReadReshare, ReadCopy, Owner (grants Read, Write and Reshare access to content in report).
`PrincipalType` enum: None (no principal type, used for whole organization level access), User, Group, App.
Sample response shows `ReportUser` entries in `value`, each with the always-present `identifier`, `reportUserAccessRight` and `principalType` members populated.
