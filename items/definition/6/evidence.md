# Item definition 6: data-agent

## Source

- [Data Agent definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/data-agent-definition): the parts, which are required, and the members of each file.
- The JSON schemas the article's samples name: [dataAgent 2.1.0](https://developer.microsoft.com/json-schemas/fabric/item/dataAgent/definition/dataAgent/2.1.0/schema.json), [stageConfiguration 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/dataAgent/definition/stageConfiguration/1.0.0/schema.json), [dataSource 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/dataAgent/definition/dataSource/1.0.0/schema.json), [fewShots 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/dataAgent/definition/fewShots/1.0.0/schema.json) and [publishInfo 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/dataAgent/definition/publishInfo/1.0.0/schema.json): the values of the source `type`, false as the default of `is_selected`, and `display_name` as the only member an element must have.
- [Source control for Fabric data agent](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-source-control): what `is_selected` does, that a semantic model has no example queries, the folder prefixes, the capacity and tenant settings an agent needs, and three sources that have no `type` value (ontology, SQL database, Azure AI Search).

## Service behaviour

Tested on 2026-12-24 (UTC) in a development tenant, on a trial capacity, with creates and updates, most of which differed in one part or member. No agent answered a question: the capacity refuses that (see Not tested). So each result is what Fabric answered, what it stored, or what its own operations for a data agent's sources, elements and example queries reported: which elements are selected, and whether they exist in the source. Nothing here shows what an agent uses.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `definition.format` is left out | The article names the JSON format. Fabric refused `JSON` with `InvalidDefinitionFormat` |
| Levels of `elements` | The article's sample puts tables directly under the schema. Fabric accepted that for a warehouse and reported the schema as not available and nothing selected in the source's real schemas, though it reported the source itself as selected. The same nesting in a mirrored database, and a KQL table without its group, were also accepted and not found. With the grouping levels, as Fabric writes them itself, the element was found and selected. The grouping types, `warehouse_tables.view`, `kusto.function` and `kusto.materialized_view` are in neither the article nor the schema |
| Views, functions, materialized views, folders | A warehouse view, a KQL function, a KQL materialized view and a folder directly under a lakehouse's files, each sent as the only element of its source, were found and selected |
| `type` of an element | Without it the update was accepted and the table was still found, but Fabric stored `lakehouse_tables` as the type, also for a warehouse. A value outside its list was refused |
| No element `id` | The article marks it as required. Fabric accepted elements without one, stored `null`, and found them by name |
| Columns can be left out | A table sent without columns was reported with all its columns selected, in a warehouse, a lakehouse, a KQL database, a semantic model (its measure too) and a mirrored database |
| Unused elements can be left out | A table left out was reported as not selected in a warehouse, both lakehouse types, a KQL database and a mirrored database (there in another schema). In a semantic model of one table, `elements` without that table left it not selected |
| `is_selected` | The article marks it as required, the schema gives false as its default. A warehouse table without it was not selected |
| `is_selected` in a graph | Every type left out was reported as selected: the edge type, the node type, and both without `elements`. An edge type sent with false was not |
| `elements` is needed | A warehouse source without it, or with an empty list, was accepted with no table selected. A graph without it had every type selected |
| `display_name` is required | An element without it was accepted. The entry keeps it required, since Fabric finds an element by its name |
| A wrong table name | Accepted. The table was reported as selected and not available |
| `source` is any name | Folders with other names were accepted, and an example query stayed with its source. Fabric renamed the folder after the type and `displayName`. Its prefix for a warehouse is `data-warehouse`, not `warehouse-tables` as on the source control page |
| `displayName` of a source | Need not be the item's name: with another name the table was still found |
| `type` of a source must fit the item | A warehouse sent as `lakehouse` was accepted as a new source and reported as not found |
| `type` cannot change | An update that changed it for a source the agent had was refused with `InvalidContent` |
| `lakehouse-tables` | Written so in one of the article's tables. Fabric refused it; `lakehouse_tables` works |
| No `unknown` | In the source's list. Fabric refused it |
| `$schema` of `data_agent.json` | The version number and the schema's address are both accepted, and Fabric stores the address. Without `$schema`, or with an unknown version, the request was refused |
| No other `$schema` | The article marks it as required in every file. Each of the other files was accepted without it |
| `aiInstructions` can be left out | The article marks it as required. Fabric stored `null` |
| No `id` of an example query | The article marks it as required. Fabric made one. It also kept a text that is not a GUID |
| `query` is required | An example without it was accepted. The entry keeps it required, since an example without its query is of no use |
| `fewShots` is required | The article and the schema make it optional. A file without it was accepted and dropped |
| No `ontology` | The source control page names an ontology as a source. Fabric's operation that adds a source refused one and said to use the surface for ontologies. A definition with the type `ontology` was accepted and stored, but the agent's list of sources did not show it |
| A source in another workspace | Accepted, and its table was found |
| An unknown `artifactId` | Accepted |
| `description` can be left out | The article marks it as required. Fabric stored `null` |
| Publishing | The article does not say whether the published parts publish the agent. With them the agent had a published description and published sources. The published files need not match the draft: a published source without a draft one was accepted |
| Parts for publishing | `publish_info.json` without `published/stage_config.json` was refused. The `published/` files without `publish_info.json` were accepted and dropped |
| An update replaces everything | An update with only the two required parts removed the source, the example query, the instructions, the published parts and the published description |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| The two required parts | A create without either was refused, with a message that names the part. A create with only these two succeeded |
| `artifactId`, `workspaceId`, `displayName`, `type` of a source | Each was refused when left out |
| `userDescription`, `dataSourceInstructions` | Stored as sent |
| `lakehouse_tables` is a lakehouse without its files | For a source of type `lakehouse` Fabric wrote a group for files beside the one for schemas. For `lakehouse_tables` it did not |
| Values of the source `type` | All but `mirrored_azure_databricks` were accepted with a matching item, at the levels the entry gives, and Fabric found the selected element |
| `question` | An example without it was refused with `InvalidContent` |

The agent was read back after the first four refusals together and after the refused `type` value, and nothing had changed.

An agent written from this entry alone, with a warehouse and a KQL database, an example query and the published parts, was accepted and published. Its published sources had the tables and the function that were sent selected, and the other tables not.

### Not tested

- An answer from an agent made with this definition. Both a create without a definition and a question to an agent were refused on the trial capacity as an unsupported SKU. It needs a workspace on a paid capacity (F2 or P1, or higher) and the tenant settings for data agents.
- Whether an agent can use a source whose elements were stored with the wrong `type`. The entry requires `type` for that reason.
- `mirrored_azure_databricks`, and the levels of its elements. It needs a mirrored Databricks catalog with tables. The value is from the source.
- KQL shortcuts. Fabric groups them under `Shortcuts` (`shortcut_grouping`). It needs a KQL database with a shortcut; the capacity refused a new eventhouse as overloaded, which is no result.
- Views of a lakehouse or a mirrored database. It needs a query that creates one.
- Folders below the first level of a lakehouse's files, and single files.
- A semantic model with two tables, one of them sent. The capacity refused the new model as overloaded.
- A SQL database as a source, for which the published `type` list has no value. It needs a SQL database.
- Azure AI Search as a source. It needs an account outside Fabric.
- Whether an example query for a semantic model is used. Fabric accepted and stored one; the source says they are not supported.

## Decisions

- `.platform` is left out. No create or update needed it.
- `$schema` is given only where a request fails without it, and only as the version number, the shorter of the two accepted forms.
- The element `type` has no `values`: its published list lacks the grouping types and three others, and the note on `elements` gives each type where it is used.
- `metadata`, `experimental`, `index_state`, `data_type`, and the `id` and `description` of an element are left out: no request needed them.
- The published files are listed and not described, since they have the form of the draft files.
- An ontology is left out of the `type` values, since a definition that names one gives the agent no source its own operations show.
- `mirrored_azure_databricks` stays in the `type` values, from the source, although the entry gives no levels for it.
