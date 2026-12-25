# Item definition 27: mounted-data-factory

## Source

- [Mounted Data Factory definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/mounted-data-factory-definition): the parts, which of them is required, and the content of `mountedDataFactory-content.json`. It links to no schema or format page.
- The [spec copy](../../../tools/sources/authoring/data-factory/actions/mounted-data-factory.json) of the operations: the name of the format.

## Service behaviour

Tested on 2026-12-23 (UTC) in a development tenant, with creates and updates that differed in one setting or part, and a read of the stored definition. No resource ID of a real data factory was at hand: every ID sent named one that does not exist.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `dataFactoryResourceId` is required | The source does not say. Fabric refused a create with the member left out, `null`, empty or a number, with `UnknownError` and no reason |
| A wrong ID gives no error | Not in the source. Fabric accepted and stored a well-formed ID of a factory that does not exist, the ID of another resource type, an ID without its first slash, and a bare factory name |
| An update must send the stored ID | Not in the source. An update with the stored ID was accepted. One with another ID was refused with `UnknownError`, also where the stored value was only a bare name, and the stored ID stayed |
| `format` is not in the entry | The spec copy names `MountedDataFactoryV1`. Fabric refused it with `InvalidDefinitionFormat` on create, update and read, as it refused an invented name on create. Without a format all three worked, and the definition read back named none |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `mountedDataFactory-content.json` is required | A definition with only `.platform` was refused: with `RequestValidationFailed` on create and `InvalidInput` on update |
| `.platform` can be left out | A create and an update without it were accepted. Fabric returned one it had made itself |

Fabric is lenient in three ways that the entry leaves out, since a client gains nothing from them. It accepted the content under another part path, and on create stored it under the right one. It accepted the member's name with a capital first letter, and stored it in the usual form. It dropped an unknown member.

### Not tested

- A create with the ID of a real data factory, whether the item then opens and shows the factory's pipelines, and what access to the factory the caller needs in Azure. Each needs an Azure Data Factory.
- An update from one real data factory to another. It needs two. The refusal above was seen only with factories that do not exist.

## Decisions

- `.platform` is left out. No create or update needed it.
- The note gives the form of the resource ID, from the source's example, because Fabric does not report a wrong one and an update could not correct it.
- That `format` must be left out is not in the entry: it is an input of the operations, and belongs in their value sources.
