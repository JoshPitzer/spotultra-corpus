---
plane: Fabric
spotultra_id: "570"
operation_id: Items_GetReport
capability: reports/reports/get
method: GET
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 570 — Items_GetReport

## 1. Confirming a report's current display name

An automation script that previously created or renamed a report wants to confirm the change succeeded. Calling this operation with the workspace ID and report ID returns the report's current `displayName`.

## 2. Checking a report's sensitivity label before sharing

Before sharing a report link, a user wants to check whether it carries a sensitivity label. This operation returns the `sensitivityLabel` field, if one is applied.

## 3. Verifying a report still exists before further processing

A pipeline that processes a list of report IDs wants to confirm each one is still present and readable before performing further work on it. Calling this operation for a given report ID confirms it exists (200 OK) or reveals it has been removed (`ItemNotFound`).
