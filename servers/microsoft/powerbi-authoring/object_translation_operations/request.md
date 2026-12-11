The operation to run and its fields. Item fields are lists, even for one item. Each item names the culture, the object and the property.

```json
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"object_translation_operations","arguments":{"request":{"operation":"List","filter":{"cultureName":"de-DE"}}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"object_translation_operations","arguments":{"request":{"operation":"Create","definitions":[{"cultureName":"fr-FR","objectType":"Table","tableName":"Sales","property":"Caption","value":"Ventes"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"object_translation_operations","arguments":{"request":{"operation":"Create","definitions":[{"cultureName":"de-DE","createCultureIfNotExists":true,"objectType":"Measure","tableName":"Sales","measureName":"Total Amount","property":"Caption","value":"Gesamtbetrag"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"object_translation_operations","arguments":{"request":{"operation":"Update","definitions":[{"cultureName":"fr-FR","objectType":"Table","tableName":"Sales","property":"Description","value":"Table des ventes"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"object_translation_operations","arguments":{"request":{"operation":"Get","references":[{"cultureName":"fr-FR","objectType":"Table","tableName":"Sales","property":"Caption"}]}}}
{"mode":"call","server_id":"microsoft/powerbi-authoring","tool":"object_translation_operations","arguments":{"request":{"operation":"Delete","references":[{"cultureName":"fr-FR","objectType":"Table","tableName":"Sales","property":"Caption"}]}}}
```

| `operation` | Required | Optional |
|---|---|---|
| `List` | – | `filter.cultureName`, `filter.objectType`, `filter.objectName`, `filter.maxResults` |
| `Get`, `Delete` | `references[]` with `cultureName`, `objectType`, `property`, and the object's names (below) | – |
| `Create`, `Update` | `definitions[]` with `cultureName`, `objectType`, `property`, `value`, and the object's names | `createCultureIfNotExists` |
| `Help` | – | – |

- `operation` is case-insensitive; keys are camelCase as shown (a `"Operation"` key is refused by the gateway). `connectionName` is optional everywhere.
- `objectType` and the names it needs: `Model` → `modelName` (`Model`); `Table` → `tableName`; `Column` → `tableName`, `columnName`; `Measure` → `tableName`, `measureName`; `Hierarchy` → `tableName`, `hierarchyName`; `Level` → also `levelName`; `KPI` → `tableName`, `measureName`.
- `property`: `Caption`, `Description` or `DisplayFolder`.
- `Update` also creates a translation that does not exist yet.

Errors (per item in `results[]`):
- `Missing required identification properties for Model: ModelName`
- `Property 'Bogus' is not translatable for object type 'Column'. Valid properties for Column: Caption, Description, DisplayFolder`
