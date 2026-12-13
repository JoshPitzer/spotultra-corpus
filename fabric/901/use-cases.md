---
plane: Fabric
spotultra_id: "901"
operation_id: Items_UpdatePlaybookDefinition
capability: playbooks/playbook/update-playbook-definition
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 901 — Items_UpdatePlaybookDefinition

## 1. Round-trip edit

An engineer reads the definition with fabric/899, adds a section, and sends the complete definition back with fabric/901, so no existing section is lost.

## 2. Deploying from Git

A release script pushes the definition from the repository with fabric/901 and `updateMetadata` set to true, then polls fabric/91 when it gets 202.

## 3. Removing a section

A team drops a section that is no longer used by sending the definition without it with fabric/901; its content is removed with it.
