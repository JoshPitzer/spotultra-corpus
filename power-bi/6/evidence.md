---
plane: PowerBI
spotultra_id: "6"
operation_id: Admin_GetActivityEvents
capability: tenant-inventory-audit/tenant-audit-reads/activity-events
method: GET
path: /v1.0/myorg/admin/activityevents
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 6 — Admin_GetActivityEvents

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/tenant-audit-reads.json` — the operation located by `"x-spotultra-spotultra-id": "6"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/tenant-audit-reads.json` (spec record)

Returns a list of audit activity events for a tenant. (`paths["/v1.0/myorg/admin/activityevents"]["get"].summary`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/activityevents"]["get"].description`)
Limitations: maximum 200 requests per hour; activity logging isn't supported for Microsoft Cloud Deutschland. (`paths["/v1.0/myorg/admin/activityevents"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/get-activity-events

Provide either a continuation token or both a start and end date time. `StartDateTime` and `EndDateTime` must be in the same UTC day, within the last 28 days, and should be wrapped in single quotes.
Permissions: the user must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/activityevents`, with optional `startDateTime`, `endDateTime`, `continuationToken`, and `$filter` query parameters. `$filter` filters results based on a boolean condition using 'Activity', 'UserId', or both properties, and supports only 'eq' and 'and' operators.
Response `ActivityEventResponse` contains `activityEventEntities` (an array of activity event objects), `continuationUri`, and `continuationToken`.
Sample activity event entities carry fields such as `Id`, `RecordType`, `CreationTime`, `Operation`, `OrganizationId`, `UserId`, `ClientIP`, `Activity`, `IsSuccess`, `WorkspaceId`, `ArtifactId`, `ArtifactName`, `ReportType`, and `CapacityId`, among others — these describe individual user activity events in the tenant's audit log.

## Response contract — the bounded activity-event projection

`activityEventEntities` remains the declared collection, and its items now resolve through the
named `ActivityEvent` definition in the spec source rather than an opaque object. The contract
exposes exactly the 33 members that the two activity events of the
first response example introduce, in that order, on the operation page
(https://learn.microsoft.com/en-us/rest/api/power-bi/admin/get-activity-events, retrieved 2026-08-26T23:05Z):

Id, RecordType, CreationTime, Operation, OrganizationId, UserType, UserKey, Workload, UserId, ClientIP, UserAgent, Activity, IsSuccess, RequestId, ActivityId, ItemName, WorkSpaceName, DatasetName, ReportName, CapacityId, CapacityName, WorkspaceId, AppName, ObjectId, DatasetId, ReportId, ArtifactId, ArtifactName, ReportType, AppReportId, DistributionMethod, ConsumptionMethod, ArtifactKind.

**This is a documented bounded common and event-example subset, not a closed schema.** Microsoft
describes an activity event as "a collection of event properties" and refers to the Microsoft 365
Management Activity schema for the full set. The contract does not claim that these
33 fields exhaust Microsoft's activity-specific schema. Unknown and
nested event-specific members are not projected: Microsoft's own first example carries a nested
`ModelsSnapshots` array that this definition deliberately does not declare, and no member may be
inferred from one observed sample or copied out of a single response.

`continuationUri` and `continuationToken` remain server-managed continuation controls: not
selectable, not person-owned, and carrying no request slot on this operation. The operation page
states that a continuation request supplies the token instead of the original start/end pair, and
its next-page example sends only `continuationToken`. Microsoft's Power BI PowerShell client makes
that rule executable: it URL-decodes the returned token once, wraps the decoded value in single
quotes, and calls the next page with start time, end time, and filter all absent.

The pagination declaration therefore fixes `continuation_mode` to `token_only` and
`token_transform` to `url_decode_then_single_quote`. The runtime must ignore the advisory
`continuationUri` for dispatch, clear the original query, and encode the transformed token exactly
once. This prevents both the unsupported token-plus-date request and a `%2B` to `%252B`
double encoding of the token. The URI remains declared
only so the response control stays hidden and structurally validated.

Authority checked 2026-08-29:

- https://learn.microsoft.com/en-us/rest/api/power-bi/admin/get-activity-events
- https://github.com/microsoft/powerbi-powershell/blob/master/src/Modules/Admin/Commands.Admin/GetPowerBIActivityEvent.cs
