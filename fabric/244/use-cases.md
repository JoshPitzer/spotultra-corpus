---
plane: Fabric
spotultra_id: "244"
operation_id: Items_CreateEnvironment
capability: spark/environment/create
method: POST
path: /v1/workspaces/{workspaceId}/environments
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 244 — Items_CreateEnvironment

## 1. Setting up a Spark environment for a new project

A data engineering team starts a new project and needs a dedicated Spark environment in their workspace to hold project-specific libraries and compute settings, separate from other teams' environments. Creating a new environment with a descriptive display name gives them that isolated starting point.

## 2. Provisioning an environment with libraries already staged

A platform team wants new environments to come pre-loaded with a standard set of custom libraries and Spark settings rather than being configured after the fact. Supplying a `definition` with the library and settings parts in the create request stages them in one call. The team then publishes the environment with fabric/264, because sessions use nothing from the definition before that.

## 3. Automating environment creation as part of workspace provisioning

An automation pipeline run under a service principal provisions a complete workspace for a new team, including a Spark environment in a specific folder with an applied sensitivity label. Calling this operation with `folderId` and `sensitivityLabelSettings` set lets the pipeline create the environment correctly placed and labeled without manual follow-up.
