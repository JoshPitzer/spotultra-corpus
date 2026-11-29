---
plane: Fabric
spotultra_id: "560"
operation_id: Items_CreateReflex
capability: reflexes/reflex/create
method: POST
path: /v1/workspaces/{workspaceId}/reflexes
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 560 — Items_CreateReflex

## 1. Standing up a new alerting item for a business process

A team wants to start monitoring a new business process, such as shipment status, and needs a fresh Data Activator item to hold the rules and actions for it. Creating a Reflex item with a descriptive display name gives them the item to configure next.

## 2. Provisioning a Reflex item as part of an automated deployment

A deployment script sets up a new workspace's contents automatically, including a Reflex item that should already contain a specific definition (its data sources, rules, and actions) rather than being empty. Supplying the `definition` in the create request provisions the Reflex fully configured in one call.

## 3. Organizing a new Reflex item into a specific workspace folder

A workspace is organized into folders by team or project, and a newly needed Reflex item should land in the correct folder immediately rather than the workspace root. Passing that folder's ID as `folderId` at creation time places the new item there directly.
