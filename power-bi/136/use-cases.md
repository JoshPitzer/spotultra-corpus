---
plane: PowerBI
spotultra_id: "136"
operation_id: Groups_UpdateGroup
capability: workspaces-folders/workspaces/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 136 — Groups_UpdateGroup

## 1. Renaming a workspace after a team reorganization

A team that owns a Power BI workspace gets a new name, and the workspace still carries the old one. Someone managing the workspace wants its name updated so it's unique and recognizable within the organization. This operation renames the workspace by its group ID without recreating it or touching its content.

## 2. Switching a Premium workspace's default dataset storage format

A workspace on Premium capacity is set to the small dataset storage format, but the team's datasets have grown and they want to switch it to large format going forward. Someone managing the workspace updates the `defaultDatasetStorageFormat` field to change this default. This operation is what applies that setting on a Premium-capacity workspace.

## 3. Automating workspace renames through a service principal

An organization manages many Power BI workspaces programmatically and wants a service principal to rename workspaces as part of an automated provisioning or cleanup process, rather than a person doing it by hand each time. This operation supports being called by a service principal profile, so the rename can happen unattended.
