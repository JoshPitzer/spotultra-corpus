---
plane: Fabric
spotultra_id: "821"
operation_id: Staging_FormatDatasourceTopic
capability: agents/data-agent/staging-format-datasource-topic
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics/format
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 821 — Staging_FormatDatasourceTopic

## 1. Format then save

An author formats a staging topic with fabric/821, reviews the result, and uploads it with fabric/850 to replace the original.

## 2. Batch formatting

A script lists staging topics with fabric/771, formats each with fabric/821, and uploads each result with fabric/850 before publishing with fabric/703.

## 3. Preview only

An author runs fabric/821 to see the generated description, decides to write their own, and uploads a hand-written version with fabric/850.
