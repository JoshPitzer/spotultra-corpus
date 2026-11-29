---
plane: Fabric
spotultra_id: "768"
operation_id: Published_DownloadDatasourceTopic
capability: agents/data-agent/published-download-datasource-topic
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/topics/content
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 768 — Published_DownloadDatasourceTopic

## 1. Starting an edit from the live version

An author downloads a published topic with fabric/768, edits it locally, uploads it to staging with fabric/850, and publishes with fabric/703.

## 2. Backing up topics

A script lists published topics with fabric/767 and saves each file's content with fabric/768.

## 3. Reviewing a change

A reviewer downloads the published topic with fabric/768 and the staging topic with fabric/772 and compares them before approving a publish.
