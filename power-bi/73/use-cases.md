---
plane: PowerBI
spotultra_id: "73"
operation_id: AvailableFeatures_GetAvailableFeatures
capability: tenant-settings/available-features/list
method: GET
path: /v1.0/myorg/availableFeatures
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 73 — AvailableFeatures_GetAvailableFeatures

## 1. Checking embed trial availability before issuing trial tokens

An embedding application is about to issue trial embed tokens for workspaces that aren't assigned to a capacity, and wants to confirm the embed trial feature is enabled before proceeding. Calling this operation returns the full feature list, including the embed trial's state, in one request.

## 2. Monitoring embed trial token usage

A development application built against Power BI Embedded wants to warn its own users as they approach their trial token limit. This operation's `additionalInfo.Usage` value on the embed trial feature reports the percentage of that allowance already consumed.

## 3. Feature-gating a service-principal-driven integration at startup

An automation running under a service principal profile wants to confirm, at startup, which optional Power BI features are currently available before deciding which code paths to enable. This operation returns that full set of feature states in a single call.
