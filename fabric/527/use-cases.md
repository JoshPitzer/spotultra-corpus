---
plane: Fabric
spotultra_id: "527"
operation_id: Items_ListOntologies
capability: ontologies/ontology/list
method: GET
path: /v1/workspaces/{workspaceId}/ontologies
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 527 — Items_ListOntologies

## 1. Cataloging the ontologies in a workspace

A team lead wants a quick inventory of every Ontology item that has been created in their Fabric workspace so far. Listing the workspace's ontologies in one call gives the display name, description, and ID of each, without having to open each item individually.

## 2. Finding an ontology's ID before working with it

A developer knows an ontology exists somewhere in a workspace but doesn't have its ID handy for a follow-up call like getting its definition or updating its properties. Listing the workspace's ontologies lets them locate the right entry by display name and read off its ID.

## 3. Scoping a listing to one folder of a large workspace

An administrator manages a workspace organized into folders by department, and wants to see only the ontologies stored under one department's folder rather than the entire workspace. Supplying that folder's ID as `rootFolderId` narrows the listing to just the ontologies in that folder and its nested folders.
