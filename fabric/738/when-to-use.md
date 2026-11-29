---
plane: Fabric
spotultra_id: "738"
operation_id: Staging_DeleteDatasourceTopic
capability: agents/data-agent/staging-delete-datasource-topic
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 738 — Staging_DeleteDatasourceTopic

## Use this when

- I want to remove an outdated topic file from a data agent datasource before the next publish.
- I uploaded a topic file to the wrong datasource and want to delete it from staging.
- I want to delete a staging topic only if nobody changed it since I read it.
- I am cleaning up the staging topics of a data agent.
