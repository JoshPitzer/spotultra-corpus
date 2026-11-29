---
plane: Fabric
spotultra_id: "530"
operation_id: Items_GetOntology
capability: ontologies/ontology/get
method: GET
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 530 — Items_GetOntology

## 1. Confirming an ontology's name and description before referencing it

A developer is writing documentation that references a particular ontology by ID and wants to confirm its exact current display name and description. Fetching the ontology by ID returns those properties directly, without needing to browse the workspace.

## 2. Checking an ontology's sensitivity label

A compliance reviewer needs to confirm whether a specific ontology carries a sensitivity label before it's shared more broadly. Retrieving the ontology's properties surfaces its `sensitivityLabel` field if one is applied.

## 3. Verifying an ontology still exists before a follow-up call

An automated workflow is about to update or fetch the definition of an ontology it discovered earlier and wants to confirm the ontology still exists and is accessible first. Calling this operation and checking for a successful response (rather than an `ItemNotFound` error) confirms the ontology is still there before proceeding.
