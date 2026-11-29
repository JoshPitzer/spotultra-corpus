---
plane: PowerBI
spotultra_id: "276"
operation_id: Reports_CloneReport
capability: reports/report-lineage/clone
method: POST
path: /v1.0/myorg/reports/{reportId}/Clone
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 276 — Reports_CloneReport

## 1. Branching off a safe copy before a redesign

An analyst wants to try a substantial redesign of a personal report in My workspace without risking the original. They clone the report under a new name and experiment freely on the copy.

## 2. Rebinding a cloned personal report to a different dataset

A personal report needs a variant that reads from a different dataset the analyst also owns. The clone is created with `targetModelId` set to that dataset's ID, so the new copy is bound to it immediately.

## 3. Moving a duplicate out of My workspace

An analyst has finished testing a personal report and wants a copy of it placed directly into a team workspace instead of staying in My workspace. They clone it with `targetWorkspaceId` set to the destination workspace's ID.
