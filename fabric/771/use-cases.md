---
plane: Fabric
spotultra_id: "771"
operation_id: Staging_ListDatasourceTopics
capability: agents/data-agent/staging-list-datasource-topics
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 771 — Staging_ListDatasourceTopics

## 1. Checking before publish

An author uploads three topics with fabric/850, lists staging topics with fabric/771 to confirm they are there, and publishes with fabric/703.

## 2. Formatting all drafts

A script lists staging topics with fabric/771, formats each with fabric/821, and uploads the result with fabric/850.

## 3. Finding a file to remove

An author lists staging topics with fabric/771 and deletes an obsolete one with fabric/738.
