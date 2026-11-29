---
plane: PowerBI
spotultra_id: "214"
operation_id: Reports_GetPagesInGroup
capability: reports/report-pages/list-pages
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/pages
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 214 — Reports_GetPagesInGroup

## 1. Building a page navigation menu for an embedded report

A developer embedding a report from a shared workspace wants to build a custom navigation menu listing every page. Listing the report's pages returns each page's `displayName` and `order`, giving the developer exactly what's needed to render the menu in the right sequence.

## 2. Finding a page's internal name to target it in another call

Someone wants to navigate directly to a particular page of a workspace report using its internal name, but only knows it by its display name. Listing all pages returns both `name` and `displayName` together, letting them match the one they need.

## 3. Auditing how many pages a workspace report contains

A content owner reviewing reports across a workspace wants to know how many pages each report has, to spot unusually large or small reports. Listing a report's pages returns the full set, whose count answers the question directly.
