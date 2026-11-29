---
plane: PowerBI
spotultra_id: "201"
operation_id: Reports_GetReportInGroup
capability: reports/reports/get
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 201 — Reports_GetReportInGroup

## 1. Fetching an embed URL for a team workspace report

An embedded-analytics application needs the embed URL for one specific report that lives in a shared team workspace. Calling this operation with the group ID and report ID returns that report's `embedUrl`.

## 2. Confirming a report's dataset before refreshing it

Before triggering a data refresh, a process wants to confirm which dataset a specific report in a named group is bound to. This operation returns the report's `datasetId`.

## 3. Verifying report access via a service principal

An automated service, authenticated as a service principal profile, needs to confirm it can still read a specific report in a workspace it manages. Calling this operation confirms access and returns the report's current properties.
