---
plane: Fabric
spotultra_id: "116"
operation_id: Items_CreateAnomalyDetector
capability: anomaly-detectors/anomaly-detector/create
method: POST
path: /v1/workspaces/{workspaceId}/anomalyDetectors
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 116 — Items_CreateAnomalyDetector

## 1. Standing up monitoring for a device telemetry table

An IoT team keeps device readings, like temperature, in a KQL database table inside a Fabric workspace and wants alerts when a device starts behaving abnormally. They create a new anomaly detector item in the workspace, naming it clearly and pointing its definition at the temperature table, the timestamp and device-ID columns, and a detection algorithm with a chosen sensitivity — so the detector starts watching that series as soon as it's created.

## 2. Provisioning an empty detector for later configuration

A workspace owner is setting up a monitoring workspace ahead of time and wants the anomaly detector item to exist and appear in the workspace's item list before the data team decides on the exact data source and model. They create the item with just a display name and description, planning to fill in the detection configuration afterward.

## 3. Scripted deployment of a monitoring item with a sensitivity label

A platform team automating environment setup needs every new anomaly detector to carry a specific sensitivity label from the moment it's created, and wants the creation to fail loudly if the label can't be applied rather than silently succeed unlabeled. They create the item with `sensitivityLabelSettings` set to the required label and the apply-or-fail strategy, ensuring compliance is enforced at creation time.
