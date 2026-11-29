---
plane: Fabric
spotultra_id: "768"
operation_id: Published_DownloadDatasourceTopic
capability: agents/data-agent/published-download-datasource-topic
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/topics/content
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 768 — Published_DownloadDatasourceTopic

## Commonly confused with

### Fabric 772 — Staging_DownloadDatasourceTopic

fabric/772 downloads a topic from the staging (draft) configuration; this operation downloads the published one.

Choose Fabric 772 when: you want the draft version.

### Fabric 767 — Published_ListDatasourceTopics

fabric/767 lists the published topic file names; this operation returns one file's content.

Choose Fabric 767 when: you do not know the file name yet.
