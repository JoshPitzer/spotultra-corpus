---
plane: PowerBI
spotultra_id: "273"
operation_id: Reports_GetReports
capability: reports/reports/list
method: GET
path: /v1.0/myorg/reports
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 273 — Reports_GetReports

## 1. Reviewing my own personal reports

A Power BI user wants to see every report sitting in their personal My Workspace before cleaning it up. Calling this operation, with no workspace ID needed, returns that full personal listing.

## 2. Checking what's been shared with me

A user wants to confirm which reports have been shared with them directly, or via a shared app, alongside their own reports. This operation's listing includes those shared reports and shared-app reports together with the caller's own.

## 3. Building a personal report picker

An application lets a signed-in user pick from their own accessible reports to embed or link to. Calling this operation on the user's behalf returns the reports available to populate that picker, without requiring the app to already know a workspace ID.
