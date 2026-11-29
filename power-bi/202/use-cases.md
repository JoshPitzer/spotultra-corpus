---
plane: PowerBI
spotultra_id: "202"
operation_id: Reports_CloneReportInGroup
capability: reports/report-lineage/clone
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/Clone
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 202 — Reports_CloneReportInGroup

## 1. Duplicating a shared report before making risky edits

A workspace member wants to try a substantial redesign of a heavily used report without risking the original. They clone the report within the same group workspace under a new name, then experiment freely on the copy.

## 2. Producing a per-team variant bound to a different dataset

A report built in a central "Templates" workspace needs a variant that reads from a different team's dataset. The clone is created with `targetModelId` set to the other team's dataset ID, so the new copy is bound to it immediately.

## 3. Copying a workspace report out to My workspace

An analyst wants a personal working copy of a report that currently lives in a shared group workspace. They clone it with `targetWorkspaceId` set to the empty GUID, landing the copy in their own My workspace.
