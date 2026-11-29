---
plane: Fabric
spotultra_id: "302"
operation_id: Items_UpdateEventstreamDefinition
capability: eventstream/eventstream/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 302 — Items_UpdateEventstreamDefinition

## 1. Redeploying a corrected eventstream configuration

A team found a mistake in how an eventstream was routing or transforming data and has fixed the configuration outside the live item. Updating the eventstream's definition pushes the corrected configuration into the existing item, overriding what was there.

## 2. Promoting a tested configuration into an existing eventstream

An eventstream configuration has been validated in a lower environment and now needs to be applied to an existing eventstream elsewhere. Updating that eventstream's definition replaces its current configuration with the promoted one.

## 3. Reworking an eventstream's sources and destinations

An eventstream's data needs are changing and its sources, transformations, or destinations need a substantial rework. Updating the eventstream's definition applies the new full configuration in place of the old one, optionally refreshing the item's metadata from the `.platform` file at the same time.
