---
plane: Fabric
spotultra_id: "772"
operation_id: Staging_DownloadDatasourceTopic
capability: agents/data-agent/staging-download-datasource-topic
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics/content
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 772 — Staging_DownloadDatasourceTopic

## Commonly confused with

### Fabric 768 — Published_DownloadDatasourceTopic

fabric/768 downloads the published (live) version; this operation downloads the staging (draft) version.

Choose Fabric 768 when: you want what is live.

### Fabric 821 — Staging_FormatDatasourceTopic

fabric/821 returns a formatted version of a staging topic; this operation returns the content as stored.

Choose Fabric 821 when: you want the content tidied with frontmatter.

### Fabric 771 — Staging_ListDatasourceTopics

fabric/771 lists staging topic file names; this operation returns one file's content.

Choose Fabric 771 when: you do not know the file name yet.
