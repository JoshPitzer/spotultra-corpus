# Item definition 29: ontology

## Source

- [Ontology definition (TMDL/new experience)](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/ontology-definition): the parts, the smallest definition, and the content of each file.
- [Ontology definition (JSON/old experience)](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/ontology-old-definition), linked from the article: read only for its format and list of parts. Nothing in the entry comes from it.
- [Update Ontology Definition](https://learn.microsoft.com/en-us/rest/api/fabric/ontology/items/update-ontology-definition), read in the spec copy, `tools/sources/authoring/ontologies/actions/ontology.json`: that an update overrides the current definition, and what `updateMetadata` does.

## Service behaviour

Tested on 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with ontologies over tables of lakehouses and a warehouse. The envelope (`.platform`, `definition.format`, a definition with only `database.tmdl`) and a complete ontology were tested on creates. The other rules were tested with updates that differed in one thing, because every create makes further items. Each result is what Fabric answered or stored. "Read" means that Microsoft's ontology query tool returned the rows of the table through the ontology.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `.platform` is not in the entry | The source counts it in the smallest definition, and says that an update accepts it only with `updateMetadata=true`. A create and an update without it worked. An update that sent it without `updateMetadata` was accepted and ignored it. With `updateMetadata=true` the item was renamed, and a description left out of the file was kept. `updateMetadata=true` without the file was refused with `InvalidInput` |
| `definition.format` is not in the entry | The source names the format TMDL. `TMDL` and `JSON` were refused with `InvalidDefinitionFormat`, each on create and on update. Without it both work |
| `model.tmdl` is not in the entry | The source says that the service writes the file when it is left out, which it did, and also that the file must hold `ref namespace default`. Fabric accepted it without that line, on a create and on an update with other `ref` lines, and added the line |
| `compatibilityLevel` is `1000000` | 1700 was refused, and so were entities without `database.tmdl`, which Fabric reads as level 1700. 2000000 was accepted, so the entry gives the value as a note and not as the only one |
| The ID in `Sql.Database` for a lakehouse | Not in the source. With the ID of the SQL endpoint the data was read, across a relationship too. With the ID of the lakehouse Fabric stored the ontology, and the data could not be read, on two ontologies. The lakehouse's name also worked |
| A table backs one entity at most | The source says this only of a junction table. Two entities on one table were refused with `BackingTableBoundMoreThanOnce` |
| `type: table` for a junction table | The source says that the type is inferred when left out. Fabric refused `table` without it |
| The time column of a time series is a `dateTime` | The source does not say so. An `int64` column was refused with `OrderingColumnNotDateTime` |
| A table relationship takes no description | The source does not say so. A `///` line above it was refused |
| A metric has `dialect: Generic` | The source also gives KQL, SQL and NaturalLanguage. Fabric refused these three with `ExplicitMetricTargetScopeRequired`, and refused each way tried of writing a target scope, which the source says TMDL cannot hold |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| The whole form | A create with two tables, two entities and a relationship was stored complete. The totals read across the relationship were those of the data. An ontology written from the entry alone, with each kind of part, a time series, a junction table, a namespace and names with spaces, was sent as an update and read back whole |
| Sources | An ontology with two expressions, each with its M query on one line, was created. The rows of a warehouse table in a schema other than `dbo`, named by `schemaName`, and those of lakehouse tables were read through it |
| An update replaces everything | An update with only `database.tmdl` removed the tables, the expression and the entities |
| A table's source | A partition without `expressionSource`, or that names an expression that is not sent, was refused. A table without a partition was accepted, and its data could not be read |
| `dataType` of a column | Without it, a property bound to the column was refused with `PropertyTypeIncompatible` |
| `dataType` of a property | Left out, unknown, or different from the column's, it was refused. The six plain types, `Any`, and `TimeSeries` of each plain type were accepted, and `Any` also when bound to a `string` column. `complex` was refused without its own description of the shape |
| A time series | `orderingColumn` was refused without `type: timeSeries`, and `timeSeries` without `orderingColumn`. Bound to a `dateTime` and a `double` column, it was read with the right averages and latest times |
| DAX in a metric | Refused with `ExplicitMetricDaxNotAllowed` |
| `backingTable` and `valueColumn` | An entity with bound properties and no `backingTable` was refused. So were a table and a column that do not exist, and a `backingConfiguration` without `valueColumn` |
| An entity needs no table | An entity with unbound properties was accepted |
| Namespaces | An entity `<namespace>#<name>` was refused with `NamespaceNotDeclared` until its namespace was sent |
| Descriptions and names | A `///` line was stored on a table, column, expression, entity, property, entity relationship, namespace, rule and metric. `description:` and an unknown member were refused. A name with a space was stored when quoted, in the object's own name and wherever another object names it. It was refused without quotes in an entity's own name and in `fromColumn` |
| `fromEntity` and `toEntity` | Each was refused when left out. An unknown relationship was refused, and so was a relationship between two tables when `fromEntity` and `toEntity` were the same entity |
| Many to many | An ontology with a junction table was stored, and the linked pairs were read. A junction table that also backs an entity was refused |
| A rule needs `statement` | Left out, it was refused with `RuleStatementMissing` |

### Accepted, and not in the entry

- File names are free. Fabric names each file after the object in it, takes several objects from one file, and drops a file that is not TMDL without a word. The entry gives the paths Fabric returns.
- `schemaName`, `mode`, `sourceColumn` and `entityName` were each left out, and the data was still read. The table was in `dbo` and all names were the same as in the source, so this shows nothing for other tables. `import` as the mode was also read. The entry keeps the source's form.
- Two `keyProperty` lines, which the source says are refused. Both were stored; the ontology's data was not read.
- An entity without `keyProperty`, and an entity relationship without `backingConfiguration`.
- An entity relationship in either direction. A table relationship with its sides reversed was stored too, and the one total read across it was still right. The entry keeps the sides as the source gives them, because only the query tool was tried. One between columns of different types was stored, and its data was not read.
- After an update without lineage tags, tables, expressions and entities kept theirs, and columns and properties got new ones.

### Not tested

- Whether an ontology of the older JSON form can be updated with these parts. It needs such an ontology.
- `complex` properties, more than one backing table for an entity, links to Fabric items, synonyms, annotations, inheritance and reusable properties. They are left out of the entry.
- The size limits, and whether the graph that Fabric makes beside an ontology fills. No rule in the entry depends on them.

## Decisions

- `.platform` and `model.tmdl` are left out, because nothing needs them. An item is renamed by the operation that updates the item.
- `database.tmdl` is `required`, although an ontology without content can be created without it. The entry is for one with content.
- Only entities are described. The other files are short enough for a note.
- Time series and many to many are in the entry, because a client that guesses their form is refused.
- The rarer forms listed under Not tested are left out to keep the entry small. The entry only names `Any`.
- The entities a rule refers to are left out: a rule is stored without them.
- The data types are a note and not `values`, because `TimeSeries<...>` stands for several.
- The older JSON form is left out. The article is about the form that replaces it.
