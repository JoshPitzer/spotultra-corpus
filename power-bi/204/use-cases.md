---
plane: PowerBI
spotultra_id: "204"
operation_id: Reports_TakeOverInGroup
capability: reports/report-lineage/take-over
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Default.TakeOver
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 204 — Reports_TakeOverInGroup

## 1. Recovering ownership after a departed employee

The person who originally owned a paginated report's data sources has left the organization and their account has been disabled, breaking scheduled operations tied to their ownership. A workspace administrator calls this operation to take over ownership of the data sources so the report keeps functioning.

## 2. Fixing a broken data source credential chain

A paginated report's underlying data source refresh starts failing because the current owner's stored credentials expired and that person is unavailable to fix it. Another authorized user takes over the data sources so they can re-enter valid credentials.

## 3. Centralizing ownership under a service account

A team decides all paginated reports in a shared workspace should have their data sources owned by a dedicated service account rather than individual employees. An administrator calls this operation, authenticated as that service account, to take over each report's data sources in turn.
