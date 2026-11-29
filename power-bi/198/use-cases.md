---
plane: PowerBI
spotultra_id: "198"
operation_id: Reports_GetReportsInGroup
capability: reports/reports/list
method: GET
path: /v1.0/myorg/groups/{groupId}/reports
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 198 — Reports_GetReportsInGroup

## 1. Listing reports in a shared team workspace

A team member wants to see all the reports currently published in their department's shared Power BI workspace. Calling this operation with that workspace's group ID returns the full list of reports it contains.

## 2. Auditing embed URLs for embedded analytics

A developer building an embedded analytics integration needs the embed URLs for every report in a specific workspace so their application can present them. This operation returns each report's `embedUrl` alongside its ID and name.

## 3. Automated reporting via a service principal

An automated process authenticated as a service principal profile needs to enumerate the reports in a workspace it has access to, as part of a scheduled inventory job. This operation supports being called by a service principal profile for exactly that purpose.
