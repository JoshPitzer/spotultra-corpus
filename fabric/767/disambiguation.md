---
plane: Fabric
spotultra_id: "767"
operation_id: Published_ListDatasourceTopics
capability: agents/data-agent/published-list-datasource-topics
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 767 — Published_ListDatasourceTopics

## Commonly confused with

### Fabric 771 — Staging_ListDatasourceTopics

fabric/771 lists topics in the staging (draft) configuration; this operation lists the published ones.

Choose Fabric 771 when: you want the draft topics that are not yet live.

### Fabric 768 — Published_DownloadDatasourceTopic

fabric/768 downloads one published topic's content; this operation lists file names only.

Choose Fabric 768 when: you already know the file name and want its content.

### Fabric 684 — Published_ListDatasources

fabric/684 lists the published datasources of the data agent, not the topic files of one datasource.

Choose Fabric 684 when: you need the datasources themselves.
