---
plane: Fabric
spotultra_id: "920"
operation_id: Contexts_GetContextContent
capability: playbooks/playbook/get-context-content
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 920 — Contexts_GetContextContent

## 1. Downloading a document

A section User lists a group's contexts with fabric/923 and downloads one context's package with fabric/920.

## 2. A context without content

fabric/920 returns `ContextContentNotFound`. Reading the context with fabric/921 shows that it is a reference context, with a `reference` and no uploaded content.

## 3. One JSON answer instead of a file

A script that wants the summary and the content together calls fabric/921 with `include=content` instead of fabric/920, and decodes the base64 `data`.
