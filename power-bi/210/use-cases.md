---
plane: PowerBI
spotultra_id: "210"
operation_id: Reports_UpdateReportContentInGroup
capability: reports/report-lineage/update-report-content
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/UpdateReportContent
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 210 — Reports_UpdateReportContentInGroup

## 1. Pushing a staging report's design into the published report

A team maintains a "staging" report where they build and review new visuals, and a separate "published" report that end users have bookmarked. Once the staging design is approved, they call this operation to overwrite the published report's content with the staging report's content, keeping the published report's ID and links intact.

## 2. Rolling an approved template into multiple downstream reports

A central "template" report defines the approved visual layout for a set of reports scattered across group workspaces. For each downstream report, this operation is called with the template report as the source, refreshing that report's visuals to match.

## 3. Pulling content from a source report in a different workspace

A group workspace has a target report whose content needs to be refreshed from a source report that actually lives in a separate workspace. The `sourceWorkspaceId` field is supplied alongside `sourceReportId` so the content can be pulled across workspaces.
