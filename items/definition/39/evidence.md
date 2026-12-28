# Item definition 39: variable-library

## Source

- [Variable library definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/variable-library-definition): the parts, their members, most variable types and what an update does to the order of value sets.
- The JSON schemas its examples name, for [variables](https://developer.microsoft.com/json-schemas/fabric/item/variableLibrary/definition/variables/1.0.0/schema.json), [settings](https://developer.microsoft.com/json-schemas/fabric/item/variableLibrary/definition/settings/1.0.0/schema.json) and [value sets](https://developer.microsoft.com/json-schemas/fabric/item/variableLibrary/definition/valueSet/1.0.0/schema.json), and the [common schema](https://developer.microsoft.com/json-schemas/fabric/item/variableLibrary/definition/common/1.0.0/schema.json) they use: `$schema`, the required members and the name patterns.
- [Variable types](https://learn.microsoft.com/en-us/fabric/cicd/variable-library/variable-types): the `Guid` and connection reference types, and the rules for a variable's name.
- [Item reference](https://learn.microsoft.com/en-us/fabric/cicd/variable-library/item-reference-variable-type) and [connection reference](https://learn.microsoft.com/en-us/fabric/cicd/variable-library/connection-reference-variable-type): the form of their values.
- [Value sets](https://learn.microsoft.com/en-us/fabric/cicd/variable-library/value-sets): a file for each set, holding only the values that differ, and the rules for its name.
- [Variable library CI/CD](https://learn.microsoft.com/en-us/fabric/cicd/variable-library/variable-library-cicd): the `valueSets` folder and the size limits.
- [Update Variable Library Definition](https://learn.microsoft.com/en-us/rest/api/fabric/variablelibrary/items/update-variable-library-definition): that an update overrides the definition, and the format `VariableLibraryV1`.

## Service behaviour

Tested on 2026-12-24, 2026-12-25, 2026-12-27 and 2026-12-28 (UTC) in a development tenant, with creates and updates of variable libraries that differed in one file, member or value (except the `DateTime` with an offset, sent with other bad values after it), each accepted one read back unless said otherwise, and with a notebook that read the variables. Most refusals were tested on an update.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| The folder is `valueSets/` | The article's full example has `valueSet/`. The value sets page's Git example has no such folder and puts the library's name in the file names. Fabric refused `valueSet/` with `InvalidContent` (`UnexpectedItem`). The file names of the Git example were not tried. Value sets sent in `valueSets/` were stored |
| `settings.json` can be left out | The article marks it as required. A create without it worked. Fabric stored one with an empty order for a library without value sets, and with the value sets in alphabetical order for one with them. An update without it worked too |
| `$schema` is required in each file | The article's tables leave it out. Without it each of the three files was refused, and so was another address |
| `ConnectionReference` | The connection reference page has `connectionReference`. Fabric refused that with `InvalidVariableType`. A create with `ConnectionReference` and an existing connection was stored |
| `Boolean` | The article's example has `boolean`, which Fabric refused with `InvalidVariableType` |
| The other types are spelled as listed | `integer`, `number`, `string`, `dateTime`, `GUID` and `itemReference` were refused with `InvalidVariableType`, and so was `Array` |
| `Guid` | The article leaves it out. Fabric accepted it, and refused a value that is not a GUID |
| `value` of an override has the variable's type | The article calls it a string. Overrides that were booleans, numbers and objects were stored and read, and a string for an `Integer` was refused |
| The name of a value set may hold a space | The schema allows it, the value sets page does not list spaces. `my set` was stored. A name that starts with a digit was refused, and the refusal gave the pattern |
| The name of a value set has at most 245 characters | The schema allows 255. Fabric refuses a path of more than 260 characters, and `valueSets/` and `.json` take 15. 245 were accepted. 246, 255 and 256 were refused with `InvalidParameter` |
| Names of value sets are unique, ignoring case | Not in the source. `test` with `Test` was refused with `DuplicateDefinitionParts` |
| `value_set` equals `name`, case included | The article says "similar". `test.json` holding the name `TEST` was refused with `ValueMismatch` |
| `Default value set` is reserved | Not in the source. Fabric refused it with `ReservedValue` |
| An override names a variable in the library, once | Not in the source. An unknown name was refused with `ValueMismatch`, and a repeated one with `DuplicateItems` |
| An update deletes what is left out | The update operation's page says only that it overrides the definition. An update with other variables removed the earlier ones, and one without the value set files removed the value sets, both without a warning |
| An `ItemReference` can name a report | The item reference page speaks of Fabric items and semantic models. A reference to a Power BI report was stored |
| The active value set cannot be left out of an update | The pages speak only of deleting it. Fabric refused the update with `DependencyNotFound` and changed nothing |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `variables.json` is required | A create and an update without it were refused with an unknown error, or with `DependencyNotFound` when a value set was sent |
| `variables`, `name`, `type`, and the `name` and `value` of an override | Each was refused when left out, and so was a value set without `name` |
| `variableOverrides` can be left out | Accepted, not read back |
| `value` is required | The article says so, the schema does not. A variable without it was refused |
| The item or connection must exist | An unknown item was refused with `ReferencedEntityNotFound`. An unknown connection was sent in two creates: one gave only an unknown error, the other `ReferencedEntityNotFoundOrAccessDenied`. An item in another workspace was accepted |
| `note` and `description` | Stored as sent, and can be left out |
| Values of each type | The right form of every type was stored as sent, by default and in a value set. For `ConnectionReference` both named existing connections. The wrong JSON type was refused for `Boolean`, `Integer`, `Number`, `String`, `ItemReference` and `ConnectionReference`, as was 1.5 for an `Integer` |
| `DateTime` ends in `Z` | Accepted with and without milliseconds. Refused without `Z`, with an offset, and when not a date |
| `ItemReference` and `ConnectionReference` members | Refused without `workspaceId`, `itemId` or `connectionId` |
| The pattern of a variable's name | A name with a space and one of 256 characters were refused, and the refusal gave the pattern. 255 characters, a hyphen and a leading underscore were accepted |
| Variable names are unique, ignoring case | `ab` with `AB` was refused with `DuplicateItems` |
| `valueSetsOrder` | Can be left out: the update stored both value sets, in alphabetical order. A name with no value set was refused with `SettingsFileValueSetInvalid`. With only `test` listed, a create and an update stored `test`, `alpha`, `prod`. Without `settings.json` both stored `alpha`, `prod`, `test` |
| The values are read | A notebook read all eight variables of the seven types with their default values and, after another value set was made active, with that set's values. A variable the set does not override kept its default. Pipelines and notebooks read `ConnectionReference` too ([item definition 8](../8/evidence.md), [item definition 28](../28/evidence.md)) |
| A type can be changed | An update that gave a variable another type and matching values was stored |

## Decisions

- `.platform` is left out. The article says it is optional, and no create or update needed it.
- `definition.format` is not in the entry. Microsoft names `VariableLibraryV1`. A create and an update with it stored the content, as they did without it. A create and an update with a made-up name also succeeded, and the update's content was stored.
- The size limits are left out and were not tested, because no rule in the entry depends on them: 1,000 variables, 1,000 value sets, fewer than 10,000 overriding values, 1 MB for the item, and 2,048 characters for a note or description.
- The pages allow 256 characters in a name and the schema 255. The entry keeps to the service's 255 for a variable, and to 245 for a value set.
- The active value set is set on the item, not in the definition. The entry names it only for what an update refuses.
