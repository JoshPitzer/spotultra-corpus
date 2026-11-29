---
plane: Fabric
spotultra_id: "770"
operation_id: Feedback_Download_Attachments_(beta)
capability: agents/data-agent/download-feedback-attachments
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/{feedbackId}/attachments?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 770 — Feedback_Download_Attachments_(beta)

## 1. Getting a screenshot

An owner finds a feedback record with fabric/820, reads it with fabric/769, sees `hasAttachments` true, and downloads the ZIP with fabric/770 and `allowDownloadWithoutSensitivityLabel` set to true.

## 2. Expired attachments

A download from fabric/770 contains only `README.txt`; with `language` set to `de` the notice explains in German that the original files are no longer available.

## 3. Missing acknowledgement

A script calls fabric/770 without the acknowledgement and gets `SensitivityLabelAcknowledgementRequired`; it repeats the call with the parameter set to true.
