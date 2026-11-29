---
plane: PowerBI
spotultra_id: "282"
operation_id: Reports_UpdateReportContent
capability: reports/report-lineage/update-report-content
method: POST
path: /v1.0/myorg/reports/{reportId}/UpdateReportContent
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 282 — Reports_UpdateReportContent

## 1. Pushing a staging report's design into a personal published report

An analyst maintains a personal "staging" report where they build and review new visuals, and a separate personal "published" report that colleagues have bookmarked. Once the staging design is approved, they call this operation to overwrite the published report's content with the staging report's content, keeping the published report's ID and links intact.

## 2. Refreshing a personal report from an approved template

An analyst keeps a personal report that should always mirror a central "template" report's layout. This operation is called with the template report as the source, refreshing the personal report's visuals to match.

## 3. Pulling content from a source report in a different workspace

An analyst's My-workspace target report needs its content refreshed from a source report that lives in a different workspace they have access to. The `sourceWorkspaceId` field is supplied alongside `sourceReportId` so the content can be pulled across workspaces.
