---
plane: Fabric
spotultra_id: "850"
operation_id: Staging_UploadDatasourceTopic
capability: agents/data-agent/staging-upload-datasource-topic
method: PUT
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 850 — Staging_UploadDatasourceTopic

## 1. Adding a policy topic

An author uploads `company-policies.md` with fabric/850, checks it with fabric/772, and publishes with fabric/703.

## 2. Saving formatted content

An author formats a topic with fabric/821 and uploads the returned content with fabric/850.

## 3. Concurrent edits

Two authors edit the same topic; the second upload with fabric/850 uses the ETag from fabric/772 as `If-Match` and fails with `PreconditionFailed`, so they download again and merge.
