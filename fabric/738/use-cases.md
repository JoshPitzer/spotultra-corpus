---
plane: Fabric
spotultra_id: "738"
operation_id: Staging_DeleteDatasourceTopic
capability: agents/data-agent/staging-delete-datasource-topic
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 738 — Staging_DeleteDatasourceTopic

## 1. Removing an outdated topic

An author lists the staging topics with fabric/771, deletes the old `pricing-2024.md` with fabric/738, and publishes the staging configuration with fabric/703.

## 2. Safe delete with ETag

An author downloads a topic with fabric/772, keeps the returned ETag, and passes it as `If-Match` to fabric/738 so the delete fails if a colleague changed the file in between.

## 3. Undoing a mistaken upload

A topic was uploaded with fabric/850 to the wrong datasource; the author deletes it there with fabric/738 and uploads it to the right datasource with fabric/850.
