---
plane: Fabric
spotultra_id: "638"
operation_id: Items_CreateUserDataFunction
capability: user-data-functions/user-data-function/create
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 638 — Items_CreateUserDataFunction

## 1. Standing up a new User Data Function item

A developer needs a place in a workspace to host a set of custom functions and wants to create the item before writing any code into it. Creating a User Data Function with just a display name and description provisions the empty item, ready to receive a definition later.

## 2. Creating a function and deploying its code in one step

A team has finished writing the code for a set of user data functions and wants to publish both the new item and its code together, rather than creating the item first and updating its definition afterward. Supplying the `definition` (the code, as base64-encoded parts) in the create request accomplishes both in a single call.

## 3. Provisioning workspace items as part of an automated setup

Someone is scripting the setup of a new workspace and needs to add its User Data Functions programmatically, along with a sensitivity label appropriate to the workspace's data classification. Creating each User Data Function with `sensitivityLabelSettings` applies the label at creation time.
