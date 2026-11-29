---
plane: PowerBI
spotultra_id: "63"
operation_id: WorkspaceInfo_GetScanResult
capability: tenant-inventory-audit/scanner/scan-result
method: GET
path: /v1.0/myorg/admin/workspaces/scanResult/{scanId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 63 — WorkspaceInfo_GetScanResult

## 1. Pulling metadata after a completed scan

A tenant administrator started a metadata scan earlier and has confirmed via a status check that it finished successfully. This operation, called with the scan ID, retrieves the full workspace metadata the scan collected.

## 2. Populating a data catalog from scan output

A data governance team is populating a catalog with dataset, report, and dataflow metadata gathered from a completed tenant scan. This operation supplies the `workspaces` array containing that detail, ready to be loaded into the catalog.

## 3. Reviewing misconfigured data sources

An administrator wants to know which data sources referenced by scanned content are misconfigured, to flag them for remediation. This operation's `misconfiguredDatasourceInstances` field, present in the completed scan's response, lists exactly those data sources.
