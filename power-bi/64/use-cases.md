---
plane: PowerBI
spotultra_id: "64"
operation_id: WorkspaceInfo_GetScanStatus
capability: tenant-inventory-audit/scanner/scan-status
method: GET
path: /v1.0/myorg/admin/workspaces/scanStatus/{scanId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 64 — WorkspaceInfo_GetScanStatus

## 1. Polling a running metadata scan

A tenant administrator started a metadata scan and needs to know when it has finished before pulling results. This operation, called repeatedly with the scan ID, reports the current status until it reaches a completed state.

## 2. Detecting a failed scan

An automated audit pipeline needs to know if a scan errored out so it can alert or retry. This operation's `error` field, present on the scan status response, surfaces that failure without needing the full scan result.

## 3. Gating a downstream results fetch

A workflow that scans workspaces and then loads results into a catalog needs to avoid requesting results before the scan is actually done. This operation provides the completion signal that gates when the results-fetching step should run.
