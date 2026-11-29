---
plane: Fabric
spotultra_id: "270"
operation_id: Items_UpdateEnvironmentDefinition
capability: spark/environment/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 270 — Items_UpdateEnvironmentDefinition

## 1. Rolling out a new set of Spark libraries to an environment

A data engineering team standardizes on a new version of a custom Python library and needs every environment that uses it updated. Overwriting each environment's definition with the new library files stages the change ready to publish.

## 2. Restoring an environment from a saved definition

After an environment's configuration is accidentally broken, a team restores it using a definition backup captured earlier. Submitting that saved definition through this operation overwrites the current staged definition with the known-good version.

## 3. Deploying environment configuration as part of a CI/CD pipeline

An infrastructure-as-code pipeline manages environment definitions as source-controlled files and pushes updated Spark settings and libraries to a target environment on each deployment. Calling this operation with the pipeline's generated definition keeps the environment's staged content in sync with source control.
