---
plane: PowerBI
spotultra_id: "210"
operation_id: Reports_UpdateReportContentInGroup
capability: reports/report-lineage/update-report-content
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/UpdateReportContent
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 210 — Reports_UpdateReportContentInGroup

## Use this when

- You need an existing report in a group workspace to display the exact visuals and pages of a different, already-published source report, without changing the target report's ID or URL.
- You're rolling out an updated design from an approved source report into a downstream report that other people already have links to.
- You want to refresh a group-workspace report's content from a source report that lives in a different workspace.
- You're keeping a stable, shared report identity (bookmarks, embeds, subscriptions tied to the report ID) while swapping in newer visual content produced elsewhere.
- You maintain a "published" report and a "staging" source report, and periodically push the staging report's content into the published one in place.
