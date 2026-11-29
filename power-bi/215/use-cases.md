---
plane: PowerBI
spotultra_id: "215"
operation_id: Reports_GetPageInGroup
capability: reports/report-pages/get-page
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/pages/{pageName}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 215 — Reports_GetPageInGroup

## 1. Confirming a known page's display name before deep-linking to it

An application already stores a report page's internal name and wants to show the user-friendly title before navigating there. Fetching that one page by name returns its `displayName` directly, without needing to list every page in the workspace report.

## 2. Checking a page's position within a workspace report

A developer building custom pagination for an embedded report needs to know exactly where a known page sits in the sequence. Retrieving that page returns its `order`, confirming its place among the report's pages.

## 3. Verifying a specific page still exists after a report edit

After a report in a shared workspace was edited by someone else, an integration wants to confirm a page it depends on by name wasn't removed. Requesting that page directly either returns its details or fails, settling the question without listing the whole report.
