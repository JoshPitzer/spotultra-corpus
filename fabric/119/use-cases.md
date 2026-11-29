---
plane: Fabric
spotultra_id: "119"
operation_id: Items_UpdateAnomalyDetector
capability: anomaly-detectors/anomaly-detector/update
method: PATCH
path: /v1/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 119 — Items_UpdateAnomalyDetector

## 1. Renaming after a scope change

An anomaly detector was originally set up to watch one metric but has since been broadened to cover a related set of signals. Its current name no longer describes what it does, and someone browsing the workspace is likely to pick the wrong detector by mistake. The person wants to rename it to reflect its actual current scope. This operation lets them change just the display name, in place, without recreating the detector or touching anything it monitors.

## 2. Documenting an undocumented detector

A workspace has an anomaly detector that was created without a description, and a teammate now asks what it's for. Rather than tracking down the original author, the person who knows adds a clear description explaining its purpose and what it's used for. This operation writes that description onto the item so anyone who opens it afterward has the context immediately.

## 3. Correcting a naming mistake

Someone notices an anomaly detector was named with a typo, or was given a generic default name during creation and never renamed. They want to fix the name (and optionally tidy up the description at the same time) so the item is easy to find and identify correctly going forward. This operation updates both fields in a single call without disturbing the detector's configuration.
