# Item definition 44: monitoring

## Source

- [Monitoring definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/monitoring-definition): the format, the parts, the members of `MonitoringProperties.json`, and what cannot be changed once it is set.
- `tools/sources/authoring/monitoring/actions/monitoring.json`, the spec copy of the operations: the same limits on an update, and the operations that turn data collection on and off.

## Service behaviour

Tested on 2026-12-23, 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates and updates of Monitoring items that differed in one member or part, and with data collection turned on for two of them. Each result is what Fabric answered or stored, or the rows that reached the database.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `$schema` is not in the entry | The source marks it as required. Fabric accepted a file without it, added the address itself and stored the same content. It refused another address with `WSMAlmUnsupportedSchema`, which says to correct the value or remove it |
| `MonitoringProperties.json` is always sent | Fabric accepted the same content under another path, ignored it and created an item with nothing configured. A create with no definition gave the same empty item |
| `parentMonitoringItem` names an item whose mode is `Auto` | The source says only that it owns the Eventhouse. A parent that was itself `Linked`, and one with no settings, were both refused with `WSMLinkedEventhouseNotFound` |
| `Auto` creates an Eventhouse, `Linked` adds a database to the parent's | With `Auto` the item got an Eventhouse and a database of its own. Not in the source for `Linked`: the item got its own database in the parent's Eventhouse, and its rows went into it and not into the parent's |
| `parentMonitoringItem` can be in another workspace | A `Linked` item was created with an `Auto` parent in another workspace, and its settings were stored as sent. Its database was made in the parent's Eventhouse, so in the parent's workspace. Two earlier creates failed with `WSMAlmImportFailed` while the parent's workspace had reached its item limit |
| `customEndpoint` and `enabled` are required | Fabric accepted `eventStream` and `customEndpoint` as empty objects, which the source says are not supported, and stored them. Neither gave a custom endpoint, so they do nothing |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| The definition does not turn collection on | Every item created or updated with `dataCollectionSettings` read `Disabled`, and the tables of the one that was checked stayed empty. After the enable operation it read `Enabled` and rows arrived. Enabling an item without the settings was refused with `WSMDataCollectionNotConfigured`. An update of an enabled item left it enabled |
| `dataCollectionSettings` can be left out, and holds exactly one object | A file without it was accepted. An empty array and one with two objects were refused with `WSMAlmInvalidDefinition` |
| `sources`, `workspaceDiagnostics`, `destinations`, `eventhouse` and both `mode` members are required | Each was left out in turn and refused with `WSMAlmInvalidDefinition` |
| The values of both `mode` members | `All`, `Auto` and `Linked` were accepted. Another value was refused for each |
| `parentMonitoringItem` | Refused with `Auto`. With `Linked`, refused when it, its `itemId` or its `workspaceId` was left out, and when `itemId` was the Eventhouse |
| `eventStream` | With `enabled` true the item's Eventstream had a custom endpoint, on create and on update. An update with false, and one without `eventStream`, each removed it |
| `operationsAgent` | Refused without `dataCollectionSettings`, with `enabled` true and with false, and refused without `enabled`. True created an Operations Agent, on create and on a later update; false created none |
| `eventhouse` on an update | Settings could be added to an item that had none. After that, leaving them out, changing the mode either way and changing the parent were each refused with `WSMDefinitionImmutableProperty` |
| `operationsAgent` on an update | Once enabled, leaving it out and sending false were both refused with `WSMDefinitionImmutableProperty` |

### Not tested

- Rows of a `Linked` item whose parent is in another workspace. Data collection was left off. In one workspace the rows of a `Linked` item reached its database.
- Reading events from the custom endpoint. It needs the endpoint's access key. No rule in the entry rests on it.

## Decisions

- `.platform` is left out. No create or update needed it.
- The format, `MonitoringV1`, is not in the entry: `formats` is for a part limited to some of several formats, and this type has one. A create and an update were accepted with it, and all others without it.
- The size limit of 5 MiB is left out. A file with these members cannot come near it.
- The source says that values are case-sensitive and other members are not accepted. An update with `auto` in lower case and a create with an unknown member were both accepted and stored. The entry gives each name and value as the source writes it, and does not mention this.
- That only one item in a workspace can collect at a time is left out. It is a rule of the enable operation, which refuses a second one with `WSMDataCollectionAlreadyEnabledInWorkspace`.
- Rows did not stop at once when collection was disabled: the last events were about 25 minutes later for one item and about 10 minutes later for the other. This is left out: it is not part of the definition.
