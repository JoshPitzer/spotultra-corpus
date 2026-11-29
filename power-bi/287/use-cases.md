---
plane: PowerBI
spotultra_id: "287"
operation_id: Reports_GetPage
capability: reports/report-pages/get-page
method: GET
path: /v1.0/myorg/reports/{reportId}/pages/{pageName}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 287 — Reports_GetPage

## 1. Confirming a known page's display name before deep-linking to it

An application already stores a report page's internal name, for a report in My Workspace, and wants to show the user-friendly title before navigating there. Fetching that one page by name returns its `displayName` directly, without needing to list every page in the report.

## 2. Checking a page's position within a personal report

A developer building custom pagination for a report they're developing in My Workspace needs to know exactly where a known page sits in the sequence. Retrieving that page returns its `order`, confirming its place among the report's pages.

## 3. Verifying a specific page still exists after editing a personal report

After making changes to a report in My Workspace, its owner wants to confirm a page they depend on by name wasn't accidentally removed. Requesting that page directly either returns its details or fails, settling the question without listing the whole report.
