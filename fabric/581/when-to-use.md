---
plane: Fabric
spotultra_id: "581"
operation_id: Items_CreateSemanticModel
capability: semantic-models/semantic-model/create
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 581 — Items_CreateSemanticModel

## Use this when

- You have a complete semantic model definition (TMDL or TMSL parts) ready to deploy and want to create it as a new item in a Fabric workspace.
- You're automating semantic model deployment as part of a CI/CD pipeline that authenticates against the Fabric REST API.
- You want the new semantic model placed in a specific folder within the workspace rather than at the workspace root.
- You need to apply a sensitivity label to a semantic model at the moment it's created.
- You're prepared to handle a long-running operation, polling until Fabric finishes provisioning the new item.
- You want the created item to live as a Fabric workspace item rather than a classic Power BI push dataset.
