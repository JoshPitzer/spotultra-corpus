# Item definition 14: eventhouse

## Source

- [Eventhouse definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/eventhouse-definition): the format, the parts and the content of `EventhouseProperties.json`.
- [Create Eventhouse](https://learn.microsoft.com/en-us/rest/api/fabric/eventhouse/items/create-eventhouse): that a create takes `definition` or `creationPayload`, not both.

## Service behaviour

Tested on 2026-12-23 (UTC) in a development tenant, with creates and updates of eventhouses that differed in one part, value or setting. Each result is what Fabric answered or what it returned when read back.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `definition.format` must be left out | The source names `JSON` as the supported format. Fabric refused `JSON` with `InvalidDefinitionFormat` on a create, an update and a read of the definition, as it refused a made-up format on a create. Without a format, all three succeeded |
| `EventhouseProperties.json` is required | The source does not say so. An empty list of parts was refused with `InvalidInput` on a create and an update, and an update with only `.platform` was refused with `InvalidInput`. The exceptions are in the next two rows |
| A create with only `.platform` | Accepted, with the same result as a create without a definition |
| The part's name is not checked | A create and an update with only a part of another name were accepted, and so was a create with the name in lower case. A part of another name sent beside `EventhouseProperties.json` was accepted and not returned |
| The content is not checked | Creates with an unknown member, with an array and with text that is not JSON were accepted, and `{}` was returned for each. An update with an unknown member was accepted and `{}` was returned. An empty payload was refused with `InvalidPayloadSize` on a create |
| A create with the definition makes no database | The eventhouse had none. A create without a definition, and one with only `.platform`, made a database with the eventhouse's name |
| `EventhouseProperties.json` changes nothing on an update | A database in the eventhouse and its rows were still there after the updates |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `EventhouseProperties.json` holds an empty object | A create with `{}` alone succeeded and `{}` was returned. A database was then added to the eventhouse, and a table with rows was written to it |
| `.platform` is optional | No create or update needed it. An update with both parts and `updateMetadata=true` renamed the eventhouse |

A create with both `definition` and `creationPayload` was refused with `RequestWithDefinitionAndCreationPayloadNotSupported`, as the source states.

### Not tested

- Whether an update keeps a `minimumConsumptionUnits` above 0. Setting one reserves capacity. Only the create operation takes the setting and the update operation cannot set it back, so releasing the capacity needs the portal or a deletion.

## Decisions

- `EventhouseProperties.json` is described with an empty `members` list, because a client has to know that the file is an empty object.
- `EventhouseProperties.json` is marked as required although Fabric takes any name: it is the only part the source gives besides `.platform`, and the only one Fabric returns with it.
- `.platform` is left out. It is optional.
- What a create makes stands under `on_create`: an update makes no database.
