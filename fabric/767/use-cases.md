---
plane: Fabric
spotultra_id: "767"
operation_id: Published_ListDatasourceTopics
capability: agents/data-agent/published-list-datasource-topics
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 767 — Published_ListDatasourceTopics

## 1. Downloading a live topic

An analyst lists published topics with fabric/767 and downloads `company-policies.md` with fabric/768.

## 2. Comparing draft and live

Before publishing, an author lists published topics with fabric/767 and staging topics with fabric/771 to see which files were added or removed, then publishes with fabric/703.

## 3. Auditing a data agent

A reviewer lists the published datasources with fabric/684 and, for each, the published topics with fabric/767.
