---
plane: Fabric
spotultra_id: "771"
operation_id: Staging_ListDatasourceTopics
capability: agents/data-agent/staging-list-datasource-topics
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 771 — Staging_ListDatasourceTopics

## Commonly confused with

### Fabric 767 — Published_ListDatasourceTopics

fabric/767 lists the published (live) topics; this operation lists the staging (draft) ones.

Choose Fabric 767 when: you want the topics that are live.

### Fabric 772 — Staging_DownloadDatasourceTopic

fabric/772 downloads one staging topic's content; this operation lists file names only.

Choose Fabric 772 when: you already know the file name.

### Fabric 690 — Staging_ListDatasources

fabric/690 lists the staging datasources of the data agent, not the topic files of one datasource.

Choose Fabric 690 when: you need the datasources themselves.
