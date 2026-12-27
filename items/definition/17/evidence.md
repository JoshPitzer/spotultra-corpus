# Item definition 17: graphql-api

## Source

- [API for GraphQL definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/graphql-api-definition): the parts, the members of `graphql-definition.json` and their allowed values.
- [GraphQL API definition schema 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/graphqlApi/definition/1.0.0/schema.json), named in the article's example: `datasources` is required and `$schema` is not. It does not describe what a data source holds.

## Service behaviour

Tested on 2026-12-23, 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates and updates of GraphQL APIs that differed in one setting or part, over a warehouse, a lakehouse's SQL analytics endpoint, a SQL database in Fabric and an Azure SQL database. The accepted APIs were then sent GraphQL queries and mutations, where the result says so. Each result is what Fabric answered or stored, or what the API returned.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| An action left out is enabled | Not in the source. A table created with only `Query` enabled was stored with `Query_by_pk`, `Create`, `Update` and `Delete` enabled too, and rows were created, updated and deleted through it. The same held with `actions` left out: all five were stored as enabled, and each ran |
| `targetObject` is a `sourceObject` | The source says only that it is the target object. Fabric refused the target's `graphqlType` with `InvalidArtifactMetadataRequest`, and refused a target that was not listed, or was listed under another data source |
| `sourceFields` and `targetFields` are source columns | Not in the source. With renamed fields, the source columns worked. The GraphQL names were accepted on create, and every query that used the relationship then failed |
| `fieldMappings` can be left out, and limits what is exposed | Not in the source. Left out, every column was stored and could be queried. A column left off the list could not be queried |
| The primary key must be in `fieldMappings` | Not in the source. Fabric refused a table's mapping without its key, with `DataSourceMetadataKeyFieldInFieldMappings`. A view and a table with no key were accepted with one column |
| `sourceItemId` is the SQL analytics endpoint's ID | Not in the source. The lakehouse's ID was refused with `DatasourceNotFound` |
| `sourceObject` has its schema, and is listed once | The source only shows it in examples. A bare name was refused, and so was a second object with the same `sourceObject` |
| `graphqlType` is unique, with letters, digits and underscores, not starting with a digit | Not in the source. A name with a space and one that starts with a digit were refused with `TypeNameNotValid`, which states the rule. A repeated name was refused |
| `sourceItemId`, `sourceWorkspaceId`, `objects`, `graphqlType`, `sourceObject`, `sourceObjectType`, `cardinality`, `targetObject`, `sourceFields` and `targetFields` are required | The source marks none. Fabric refused a create without each one |
| `sourceType` is required | The source does not mark it. Left out, Fabric took the source as `SqlAnalyticsEndpoint` and did not find the warehouse |
| `objects` has at least one, and one that is a query | Not in the source. An empty list was refused, and so was an API whose only object was a mutation procedure |
| A view takes `Query` only | Not in the source. `Create` on a view was accepted, was not stored, and the API had no mutations |
| A SQL analytics endpoint has no mutations | Not in the source. `Create` was accepted and stored as enabled, but the API had no mutations |
| `IsStoredProcedureQueryNode` left out gives a mutation | Not in the source. The procedure ran as a mutation and did not exist as a query |
| `sourceItemId` and `sourceWorkspaceId` for `AzureSql` | The source shows them only in an example. A query returned rows with the connection's ID and with an invented ID as `sourceItemId`, and with zeros, with a real workspace's ID and without `sourceWorkspaceId`. So Fabric does not use them, but it refused the source without a `sourceItemId` |
| `connectionId` is required for `AzureSql` | The source does not say. Without it Fabric refused the source as an invalid type. The `Warehouse`, `SqlAnalyticsEndpoint` and `SqlDbNative` sources ran without one. An unknown one was refused |
| `sourceItemId` of a `SqlDbNative` source is the database's ID | Not in the source. A list and a query by key returned the rows |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `graphql-definition.json` is required | Under another path it was refused with `ALM.MissingDefinitionParts`. A create with only `.platform` gave an API with no schema that answered no query |
| `datasources` is required | Refused without it. An empty list was accepted and gave an API with no schema |
| `sourceType`, `sourceObjectType`, `cardinality` and `actions` take only the listed values | One value outside each list was refused with `ALM.InvalidDefinitionInvalidPropertyType`, as was an unknown action |
| `SqlAnalyticsEndpoint` and `Warehouse` | Queries returned the rows, also from one API with both sources |
| `AzureSql` and `SqlDbNative` | Queries returned rows. No mutation was sent to them |
| A `connectionId` on a `Warehouse` source | Queries returned the rows with a saved connection |
| `Table`, `View` and `StoredProcedure` | Each was queried or run, and returned the expected rows |
| `Enabled` and `Disabled` | Each of the six actions was refused when called while disabled; the enabled ones ran |
| `fieldMappings` goes from source column to GraphQL field | Renamed fields were queried by their new names |
| The four cardinalities | Each returned the related rows |
| The `linking…` members | `ManyToMany` was refused without each one. The linking table worked without being in `objects` |
| `IsStoredProcedureQueryNode` | True gave a query, and false a mutation |
| An update replaces the definition | An object and a relationship left out were removed. An action that had been disabled and was left out was enabled again. An empty `datasources` removed the schema |

## Decisions

- `.platform` is left out. The source marks it as not required, and no create or update needed it.
- `$schema` is left out. Creates without it worked and Fabric stored it by itself. A wrong address was accepted too.
- `field` is not marked as required. Left out, Fabric named the field after the target type.
- `actions` is described in one note, not as six members with the same two values.
- `isUserDefinedKeyField`, which Fabric adds to every object it stores, is left out. The source does not name it, and no create needed it.
- Fabric accepts some mistakes without an error: a view given as `Table`, which could be queried, `Execute` on a table, `Query` in place of `Execute` on a procedure, and a column that does not exist, which is not exposed. The entry leaves these out.
- `definition.format` is left out. Creates without it worked. `GraphQLApiV1` on create and `JSON` on create and on update were refused with `InvalidDefinitionFormat`.
- `sourceWorkspaceId` is marked as required, because every other source type needs it. For `AzureSql` the entry gives the zeros of the source's example.
