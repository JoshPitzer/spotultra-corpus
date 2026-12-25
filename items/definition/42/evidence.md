# Item definition 42: plan

## Source

- [Plan definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/plan-definition): the parts, which sheets and visuals take them, and the members of each file.
- The JSON schemas the article names in `$schema`, for [definition.json](https://developer.microsoft.com/json-schemas/fabric/item/plan/definition/definition/1.0.0/schema.json), [planProperties.json](https://developer.microsoft.com/json-schemas/fabric/item/plan/definition/planProperties/1.0.0/schema.json), [sheet.json](https://developer.microsoft.com/json-schemas/fabric/item/plan/definition/sheets/sheet/1.0.0/schema.json), [commentSettings.json](https://developer.microsoft.com/json-schemas/fabric/item/plan/definition/sheets/commentSettings/1.0.0/schema.json), [dataInput.json](https://developer.microsoft.com/json-schemas/fabric/item/plan/definition/planning/dataInput/1.0.0/schema.json) and the Planning [properties.json](https://developer.microsoft.com/json-schemas/fabric/item/plan/definition/planning/properties/1.0.0/schema.json). They gave the members of `workloadItemEntityVisuals`, the settings of `column_type`, the values of `dataType` in a pivot assignment, and both members of `topPositionFilterExpandConfig` as required.
- The schemas for a [connection reference](https://developer.microsoft.com/json-schemas/fabric/common/connectionReference/1.0.0/schema.json) and an [item reference](https://developer.microsoft.com/json-schemas/fabric/common/itemReference/1.0.0/schema.json), which the first schema refers to: the members of `connection` and `semanticModel`.

## Service behaviour

Tested on 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates and updates of plans, each read back. Several sheets that each differed in one thing were sometimes sent in one update. Each result is what Fabric answered or stored. On 2026-12-25 seven plans were opened in the portal: one made from an earlier form of this entry, which followed the article; one built by hand there, whose definition was read and is the model for the visual's files; and five made after it. One made from the entry with two row fields, one column field, two measures and an input column showed every row level, column and number of the model.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| The Planning `properties.json` holds `properties`, with the assignments in it | The article puts them in `visuals`, keyed by the visual's ID. Fabric stored that, and the opened visual had no fields. The plan built by hand has `properties`, which the schema allows and does not describe |
| `sheet.json` is left out | The source requires it for every sheet. With one written as the article says, and `canvasStyle: {}`, the opened sheet showed its start page and no visual. Without one it showed the visual. The plan built by hand has every member of `canvasStyle` |
| `visualType` 80, `position`, `dimension` | Not in the source. From the plan built by hand |
| `visualState` for the totals of an input column | Not in the source. Two plans differed only in it, and two numbers were typed in each. With it, the totals of the rows above and of all rows were right, also after a reload. Without it they stayed empty. The form is that of the plan built by hand, without its other members |
| `Native` is not in the entry | The article's example has such a column for a measure, and so does the plan built by hand. A plan without it, and without the `measureGuid` in the measure's assignment, showed the same table |
| `order`, `tableName`, `name`, `columnType`, `dataRoleType` and `sourceType` of an assignment are required | The article's table does not name them, its example has three, and the schema makes them optional. Without all six the visual had its fields with blank names and no rows. They were left out together, so which of them is needed is not known |
| `semanticModelReference` has the members the source calls the legacy form | With `connection` and `semanticModel`, the form the source calls portable, the create and the update succeeded and the plan had no model. Adding `sourceType` to them changed nothing |
| `sourceType` is required | Without it the update succeeded and no model was stored. A value outside the source's list was refused as a missing value |
| `semanticModelReference` cannot be changed by an update | Once a plan had a model, an update with another model, another mode or none succeeded and changed nothing. A plan without one took it from an update |
| `connectionId` is not in the entry | The source requires it in this form. Plans without it showed the model's data. Fabric also stored a made-up connection and a made-up model, so it checks neither |
| `directLakeMode`, `directQueryMode` can be left out | The source requires them. Fabric stored `false` |
| `$schema` is not in the entry | The source requires it in every file. Fabric accepted `sheet.json` with the article's spelling, the schema's, another address and none, and stored its own. A plan with none in any file was made |
| `workloadItemName` is not in the entry | The source requires it. Without it Fabric used the item's name. A different name was stored |
| `visualType` is not in the entry | On a planning sheet Fabric stored `PLANNING` without it, and also for a value outside the source's list |
| `planProperties.json` is needed only on a create | An update without it kept what was stored. A create without it was accepted too, and then `workloadModeConfig` was missing |
| `dataInput.json` is for columns that users fill in | The source requires it for every Planning visual. Fabric accepted a visual without it, and returned none for one with `columns: []` |
| `commentSettings.json` is not described | The source requires it for a planning sheet. The opened sheet without it showed its visual. Where it is sent, Fabric needs only `recordGuid` and fills in the rest |
| `visualId` of a column is not in the entry | The source requires it. Fabric took it from the path |
| A failed update can leave the plan partly changed | After one, the earlier sheets were deleted and the new sheet stood without its visual |
| An update keeps the parts left out | Not in the source. An update without `definition.json` was refused |
| A sheet or column left out is deleted | Not in the source. `sheets: []` deleted every sheet, and `columns: []` every column |

Making a plan also makes a SQL database in the workspace, named `__fabric_plan_sys`, which all plans there share. It counts against the capacity's limit of active SQL databases: at the limit, a create was refused with `SqlDatabasePerCapacityLimitReached`. The database stayed after the last plan was deleted, and could then be deleted itself.

A number typed into the input column was stored at once, without saving the plan. The definition does not hold it.

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `sheets`, and the `recordGuid`, `displayName` and `sheetType` of a sheet | Each was refused when left out, as was a `recordGuid` that is not a UUID |
| `sheetType` | A value outside the list was refused. Fabric accepted the eight of the source and `PAGE_BUILDER`, which the source does not have |
| `visualId` | A visual without it was refused |
| `{sheetId}` and `{visualId}` equal the IDs in `definition.json` | Files under another ID were dropped and the request succeeded |
| `measureGuid`, `name` and `dataInputType` of a column | Each was refused when left out |
| `column_type` can be `{"Number": {}}` | Stored as sent |

### Accepted, and not checked by Fabric

These rules rest on the source: Fabric stored content that breaks them.

- `workloadModeConfig` and the members of `EDIT` and `READ`: `"properties": {}` was stored. Whether a plan opens without them is not known.
- `bucketId` and `dataType`: a value outside the source's list was stored. In plans that showed data, all three buckets and the types `String`, `Int64` and `Double` worked; `DateTime` and `Boolean` rest on the source.
- `columnMeta` and `column_type`: a column without either was accepted.

### Not tested

- Whether `visualState` works without its four empty members, and an aggregation other than `Sum`.
- Whether `visualType`, `position` and `dimension` are needed.
- More than one field in `columns`, and more than one input column.
- An assignment to a level of a hierarchy, whose `id` the article gives as `[Table[Hierarchy]]~|||~Table[Column]`.
- A Direct Lake model, with `directLakeMode` true.
- Whether `semanticModelName`, `semanticModelWorkspaceId` and `semanticModelWorkspaceName` are needed. The model was stored with only `semanticModelId` and `sourceType`.
- The files that the entry does not list. They need a PowerTable or a writeback database.
- An ID that two columns share.

### Where the sources contradict each other

| Subject | Contradiction |
| --- | --- |
| `.platform` | Required in the article's table, not mandatory in its text. No create or update needed it |
| `canvasStyle` | No member is required in the article. The schema requires 13 |
| `topPositionFilterExpandConfig` | Both members are optional in the article and required in the schema |
| `pageLevelFilterAssignments`, `commentary` | Required in the article, optional in the schema |
| `data_type` | `Number` or `Text` in the article. The schema adds `DateTime` and `Date` |
| `automations.json`, `forms.json` | The article calls both an array, and gives `automations.json` the members of an object |
| `definition.format` | The article says JSON. The contract allows only `PlanV1`, which a create, a read and an update accepted. The read accepted any value |

### What the sources leave open

- What kind of connection `connectionId` must be.
- Which `sheetType` holds which kind of visual, and which `visualType` an Intelligence visual has.
- Which `dataInputType` goes with which key of `column_type`. The article's example pairs 6 with `Number`.
- Whether `sourceId` always equals `id`. It does in the example and in the plan built by hand.

## Decisions

- Only what a plan with one planning sheet and one Planning visual needs is described. The other `sheetType`, `measure_type` and `dataInputType` values are left out, because they need files or settings the entry does not describe.
- The files for writeback, scenarios, inserted rows, PowerTable visuals, cubes and Connected Planning are not listed, because no client can write them from the entry. An update that leaves them out keeps them. Their members are in the article.
- The members of `EDIT` are named in one note instead of one by one.
- `workloadModeConfig` stays required, as the source has it, because every plan that was opened had it.
- `sheet.json` and `commentSettings.json` are listed and not described. A sheet works without either, and which members of `canvasStyle` a `sheet.json` needs is not known.
- Of what the plan built by hand holds, the entry leaves out what records the look and state of the visual (the rest of `visualState`, `visualStyles`, `superFilterAssignments`, `layerProperties`, `splitByCategory`), and the IDs that the portal adds to the model reference (`artifactId`, `datasetRelations`, `url`).
- Optional members that only set the display or order are left out.
