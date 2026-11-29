---
plane: Fabric
spotultra_id: "539"
operation_id: Items_GetOperationsAgentDefinition
capability: agents/operations-agent/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 539 — Items_GetOperationsAgentDefinition

## 1. Exporting an OperationsAgent for source control

A team wants to check its OperationsAgent's configuration into a Git repository as part of a CI/CD process. They retrieve the OperationsAgent's public definition, which comes back as a set of definition parts in the CI/CD-oriented `OperationsAgentV1` format, and commit those parts to their repository.

## 2. Cloning an OperationsAgent into another workspace

A workspace admin wants to recreate an existing OperationsAgent in a second workspace with the same configuration. They pull the source OperationsAgent's definition first, so they have the exact content needed to create the equivalent item elsewhere.

## 3. Auditing what an OperationsAgent is actually configured to do

Someone reviewing a workspace wants to verify the real configuration behind a particular OperationsAgent rather than trust its name alone. Retrieving the definition surfaces the underlying JSON content so they can inspect it directly.
