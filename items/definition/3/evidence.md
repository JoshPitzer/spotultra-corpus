# Item definition 3: azure-databricks-storage

## Source

- [Azure Databricks Storage definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/azure-databricks-storage-definition): the format, the two parts, which of them is required, and the content of `definition.json`.

## Service behaviour

Tested on 2026-12-23 (UTC) in a development tenant, with creates and updates that differed in one part, value or setting. Each result is what Fabric answered or what it returned when read back.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `definition.format` must be left out | The source names `JSON`, and the specs of `fabric/159`, `fabric/163` and `fabric/164` name `AzureDatabricksStorageV1`. Fabric refused `AzureDatabricksStorageV1` with `InvalidDefinitionFormat` on a create, an update and a read of the definition. It refused `JSON` the same way on a create and an update sent through the generic item operations (`fabric/344`, `fabric/383`). Without a format, all of them that were tried succeeded: the three typed operations and the generic create |
| The content must be a JSON object | Not in the source. Text that is not JSON was refused on a create and an update, and an array on a create, each with `Unknown` and no reason |
| A member in the object is dropped | Not in the source. A create and an update with an unknown member were accepted, and `{}` was returned |
| A definition is not needed to create the item | A create with only a name gave the same stored definition as one with `definition.json`. A create with only `.platform` was accepted too |
| An update has nothing to change | An update with `{}` was accepted and `{}` was returned |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `definition.json` is required | A create and an update with only a part of another name were refused with `InvalidContent`, which names the missing file. An update with only `.platform` and a create with an empty list of parts were refused with `InvalidInput`. The one exception found is the create with only `.platform`, above |
| `definition.json` holds an empty object | A create with `{}` succeeded and `{}` was returned |
| `.platform` can be left out | A create and an update without it were accepted. Fabric returned one it had made itself |

### Not tested

- Use of the item from Azure Databricks. It needs an Azure Databricks workspace, and the definition has no setting for one.

## Decisions

- `.platform` is left out, because no create or update needed it.
- `definition.format` is not in the entry. A refused value belongs to the operations, not to the item's files.
- `definition.json` stays required although a create with only `.platform` was accepted: such a definition gives a client nothing, and an update refuses it.
- The entry has no `on_update`, because an update has no setting to replace.
- That unknown members are dropped is not in the entry: a client that sends the empty object never meets it.
