---
plane: PowerBI
spotultra_id: "135"
operation_id: Groups_GetGroup
capability: workspaces-folders/workspaces/get
method: GET
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 135 — Groups_GetGroup

## 1. Checking whether a workspace is on dedicated capacity

Before scheduling a heavy refresh, an analyst wants to confirm whether a specific workspace runs on a dedicated capacity or shared capacity. Looking up the workspace by its ID returns `isOnDedicatedCapacity` and, when true, the `capacityId` it is assigned to, telling the analyst what resources back the refresh.

## 2. Finding the Log Analytics workspace tied to a Power BI workspace

An administrator troubleshooting report performance needs to know which Log Analytics workspace is collecting diagnostics for a given Power BI workspace. Retrieving that single workspace returns its `logAnalyticsWorkspace` assignment, which only comes back on a single-workspace lookup like this one.

## 3. Confirming a workspace is read-only before making changes

Someone about to hand off content ownership wants to verify a workspace isn't locked to read-only before assuming edits will succeed. Fetching the workspace by ID returns `isReadOnly`, settling the question before any further action is attempted.
