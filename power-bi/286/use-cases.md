---
plane: PowerBI
spotultra_id: "286"
operation_id: Reports_GetPages
capability: reports/report-pages/list-pages
method: GET
path: /v1.0/myorg/reports/{reportId}/pages
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 286 — Reports_GetPages

## 1. Building a page navigation menu for a report in progress

A developer working on a report still sitting in their own My Workspace wants to build a custom navigation menu listing every page. Listing the report's pages returns each page's `displayName` and `order`, giving the developer what's needed to render the menu correctly.

## 2. Finding a page's internal name to target it in another call

Someone wants to navigate directly to a particular page of a personal report using its internal name, but only knows it by its display name. Listing all pages for that report returns both `name` and `displayName` together, letting them match the one they need.

## 3. Checking how many pages a personal report has before publishing it

Before moving a report from My Workspace into a shared workspace, its author wants to confirm it has the expected number of pages. Listing the report's pages returns the full set, whose count settles the question.
