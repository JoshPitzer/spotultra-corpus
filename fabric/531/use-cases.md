---
plane: Fabric
spotultra_id: "531"
operation_id: Items_UpdateOntology
capability: ontologies/ontology/update
method: PATCH
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 531 — Items_UpdateOntology

## 1. Renaming an ontology to match a new naming convention

A team adopts a new naming standard for Fabric items and needs to rename an existing ontology to match it. Updating the ontology's `displayName` changes the name shown across the workspace without touching the ontology's underlying entity types or relationships.

## 2. Correcting an ontology's description

An ontology's description no longer reflects what it actually models, after the team expanded its scope. Updating the `description` field brings the documentation in line with the ontology's current purpose.

## 3. Batch-updating ontology metadata during a governance cleanup

A governance team reviewing all ontologies in a workspace finds several with outdated or unclear names and descriptions. Calling this operation once per ontology lets them update each one's display name and description in place, without recreating or otherwise disturbing the ontology.
