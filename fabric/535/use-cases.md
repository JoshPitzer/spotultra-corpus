---
plane: Fabric
spotultra_id: "535"
operation_id: Items_CreateOperationsAgent
capability: agents/operations-agent/create
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 535 — Items_CreateOperationsAgent

## 1. Standing up a database health monitor

A workspace contributor wants an automated watcher on a KQL database so that nobody has to manually check for query timeouts or stalled ingestion. They create a new OperationsAgent with a definition that references the Kusto database as a data source, includes instructions for what conditions to watch, and wires up an action to run a remediation pipeline when triggered.

## 2. Alerting a Teams channel on operational anomalies

An analytics team wants operational alerts to land directly in a Teams channel instead of relying on someone checking dashboards. They create an OperationsAgent whose definition sets the message destination to a specific Teams channel, so the team gets notified as soon as the configured conditions are met. In tests the destination was accepted but was missing when the agent was read back, so they check that an alert arrives.

## 3. Provisioning a placeholder agent for later configuration

A workspace owner is setting up a new workspace's item inventory ahead of a project kickoff and wants an OperationsAgent placeholder in place — with just a display name and description — that the team will configure with instructions and data sources once requirements are finalized.
