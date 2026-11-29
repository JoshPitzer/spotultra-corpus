---
plane: Fabric
spotultra_id: "557"
operation_id: Workspaces_ProvisionIdentity
capability: workspaces-folders/workspace-identity/provision
method: POST
path: /v1/workspaces/{workspaceId}/provisionIdentity
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 557 — Workspaces_ProvisionIdentity

## Use this when

- A workspace needs its own managed identity so that items inside it, such as a Dataflows Gen2 dataflow, can authenticate to data sources without relying on a person's credentials.
- A team wants to configure workspace identity as the authentication method for a supported item and the workspace does not yet have an identity provisioned.
- A workspace admin is setting up secure, credential-free access to external resources for the workspace's own items and needs the underlying identity to exist first.
- Governance or security requirements call for using a dedicated service identity per workspace, rather than shared service principals, and the workspace's identity has not yet been created.
- An automated setup process for a new workspace needs to establish its managed identity as part of the workspace's initial configuration.
