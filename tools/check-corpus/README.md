# check-corpus

A read-only structural check of the hand-edited corpus content: `index.json`, `enum/`, `items/` and the plane folders listed in `planes` in [the shared layout file](../shared/corpus-layout/config.json), including `microsoft-graph/`. These files are sources of record, not derived, so this check is what keeps them consistent with each other and with the source spec copies under `tools/sources/authoring/` that they were written from.

It does not repeat what `tools/derive-value-sources.mjs --mode check` covers. That script derives every `operation-contract-value-source.json` and `planning/value-source-rules.json` and refuses any byte that differs, so this tool only confirms that those two kinds of file exist where expected and parse as JSON, that no live operation's value source names a retired operation (check `retired-references`), and that every `service_refusals` entry has the shape Spotultra MCP reads and names a member of the operation's contract (check `service-refusals`); it does not check their headers or other contents.

## Running

Node.js 18 or later, no packages to install. From the repository root:

```bash
node tools/check-corpus/cli.mjs
```

`--corpus <dir>` checks another directory laid out like the repository root, for example a scratch copy. Without it the corpus is the repository root, found from the script's own location.

The tool writes nothing. It prints one JSON report to standard output:

```json
{
  "operations": 1090,
  "failures": 1,
  "checks": [{ "name": "index", "failures": 1 }],
  "detail": [
    { "check": "index", "code": "index_count_mismatch", "file": "index.json", "message": "count is 1089, ids hold 1090" }
  ]
}
```

- `operations` is the number of numeric operation folders found under the plane folders.
- `checks` lists every check in the order it runs, with its failure count.
- `detail` holds every failure, grouped by check in that order, then sorted by `file`, `code` and `message` (digit runs compare by value, so `fabric/2` comes before `fabric/10`). `file` is relative to the corpus root.
- The output has no timestamps; two runs over the same corpus print identical bytes.

### Local-only files

Files git never ships are treated as absent, so a run on a working tree gives the result CI gives on the commit. `local_only` in `config.json` lists them, following the repository's `.gitignore`:

- `names`: operating-system, editor and dump debris (`.DS_Store`, `Thumbs.db`, `desktop.ini`, `.idea`, `.vscode`, `*~`, `*.swp`, `*.swo`, `*.dump.json`). An entry with such a name, at any depth, is left out of the corpus content and of the source spec copies, so it is neither reported as unexpected nor read.
- `folders`: the git-ignored local record folders (`tools/sources/live-tests/`, `docs/reports/`). A citation or index path into them does not exist, even when the files are present locally.

The list is configured rather than read from `.gitignore`; change both together. AGENTS.md forbids force-adding an ignored path, so a committed file can never have one of these names.

Exit status: `0` when nothing fails, `1` when any check fails, `2` when the arguments are wrong or the corpus directory does not exist (a message goes to standard error).

## The checks

Each check is one module under `src/checks/`. A check skips a document it cannot read or parse; `file-set` and `documents` report those for the corpus content, and `source-specs` for the spec copies.

### index (`src/checks/index-entries.mjs`)

| code | when |
| --- | --- |
| `index_malformed` | `ids`, or one plane under it, is not an object |
| `index_plane_unknown` | `ids` has a key that is not a configured plane folder |
| `index_count_mismatch` | `count` differs from the number of ids under `ids` |
| `index_id_invalid` | an id is not a numeric name |
| `index_folder_missing` | an id has no folder `{plane}/{id}` |
| `index_folder_unlisted` | a numeric folder under a plane is not in the index |
| `index_source_malformed` | an entry has no string `path` |
| `index_source_outside` | `path` does not start with `sources.prefix` (`tools/sources/authoring/`) |
| `index_source_missing` | `path` does not name an existing file (every segment compared with its exact case) |

### retirement (`src/checks/retirement.mjs`)

The checker and updater render marker failures with the templates in `retirement.messages` in the shared retirement configuration.

An index entry carrying `retirement.key` (`retired`) is a retired operation. Its marker is checked by the rules in `tools/shared/retirement/marker.mjs`, which `tools/update-operations` also applies to a `retire` request. The field names are `retirement.fields`, `replacement_fields` and `no_replacement_fields`; `removed_on` is `null` or a real calendar date matching `retirement.date`; a `<plane>/<id>` names a plane folder and a numeric id. Each failure is reported against `index.json`, naming the operation and the field.

| code | when |
| --- | --- |
| `retired_malformed` | `retired` is not an object |
| `retired_key_unknown` | `retired` has a key other than `removed_on`, `evidence`, `replaced_by` and `no_replacement` |
| `retired_removed_on_missing` | `removed_on` is absent |
| `retired_removed_on_invalid` | `removed_on` is neither `null` nor a real calendar date `YYYY-MM-DD` |
| `retired_evidence_missing` | `evidence` is absent |
| `retired_evidence_blank` | `evidence` is not a non-blank string |
| `retired_replacement_unstated` | there is neither `replaced_by` nor `no_replacement` |
| `retired_replacement_conflict` | there are both |
| `retired_replaced_by_malformed` | `replaced_by` is not an array |
| `retired_replaced_by_empty` | `replaced_by` is empty |
| `retired_replacement_malformed` | an entry of `replaced_by` is not an object |
| `retired_replacement_key_unknown` | an entry has a key other than `operation` and `when` |
| `retired_replacement_operation_invalid` | an entry's `operation` is absent or not `<plane>/<id>` |
| `retired_replacement_self` | an entry names the retired operation itself |
| `retired_replacement_unknown` | an entry names an operation the index does not hold |
| `retired_replacement_retired` | an entry names an operation that is itself retired |
| `retired_replacement_duplicate` | two entries name the same operation |
| `retired_replacement_when_blank` | an entry's `when` is present and not a non-blank string |
| `retired_no_replacement_malformed` | `no_replacement` is not an object |
| `retired_no_replacement_key_unknown` | `no_replacement` has a key other than `reason` |
| `retired_no_replacement_reason_blank` | `no_replacement.reason` is not a non-blank string |

### deprecation (`src/checks/deprecation.mjs`)

An index entry carrying `deprecation.key` (`deprecated`) is a deprecated operation: Microsoft still publishes it but marks it deprecated. Its marker is checked by the same rules in `tools/shared/retirement/marker.mjs` as a retirement marker, with the `deprecation` section of the shared retirement configuration: the date field is `retires_on` (`deprecation.date_field`), the codes start with `deprecated_` (`deprecation.code_prefix`) and the messages are `deprecation.messages`. `tools/update-operations` applies the same rules to the marker a `deprecate` request writes. A replacement must be in the index, must not be retired and must not be the operation itself; it may itself be deprecated. Each failure is reported against `index.json`, naming the operation and the field.

| code | when |
| --- | --- |
| `deprecated_retired` | the entry also carries `retired` (`deprecation.excludes`) |
| `deprecated_malformed` | `deprecated` is not an object |
| `deprecated_key_unknown` | `deprecated` has a key other than `retires_on`, `evidence`, `replaced_by` and `no_replacement` |
| `deprecated_retires_on_missing` | `retires_on` is absent |
| `deprecated_retires_on_invalid` | `retires_on` is neither `null` nor a real calendar date `YYYY-MM-DD` |
| `deprecated_evidence_missing`, `deprecated_evidence_blank` | `evidence` is absent, or not a non-blank string |
| `deprecated_replacement_unstated`, `deprecated_replacement_conflict` | there is neither `replaced_by` nor `no_replacement`, or there are both |
| `deprecated_replaced_by_malformed`, `deprecated_replaced_by_empty` | `replaced_by` is not an array, or is empty |
| `deprecated_replacement_malformed`, `deprecated_replacement_key_unknown` | an entry of `replaced_by` is not an object, or has a key other than `operation` and `when` |
| `deprecated_replacement_operation_invalid` | an entry's `operation` is absent or not `<plane>/<id>` |
| `deprecated_replacement_self`, `deprecated_replacement_unknown`, `deprecated_replacement_retired` | an entry names the deprecated operation itself, an operation the index does not hold, or a retired operation |
| `deprecated_replacement_duplicate`, `deprecated_replacement_when_blank` | two entries name the same operation, or an entry's `when` is present and not a non-blank string |
| `deprecated_no_replacement_malformed`, `deprecated_no_replacement_key_unknown`, `deprecated_no_replacement_reason_blank` | `no_replacement` is not an object, has a key other than `reason`, or has no non-blank `reason` |

No check ties the marker to the cards: the `Deprecated:` paragraph that `tools/update-operations` writes under `## Limitations` in `what-it-does.md` is not compared with it.

### source-specs (`src/checks/source-specs.mjs`)

Every `.json` file under `sources.prefix` is a spec copy. An operation in it is annotated with `sources.id_key` (`x-spotultra-spotultra-id`, the id as a string) and `sources.plane_key` (`x-spotultra-plane`, the in-file plane spelling). Each entry in [index.json](../../index.json) names the spec that must annotate its operation exactly once.

| code | when |
| --- | --- |
| `source_spec_invalid` | a spec copy does not parse as JSON |
| `source_spec_operation_repeated` | a spec copy annotates more than one operation with the same plane and id |
| `source_spec_operation_missing` | an index entry's `path` names a spec copy that annotates no operation with that entry's plane and id; reported against `index.json` |
| `source_spec_reference_unresolved` | a `sources.reference_key` (`$ref`) value matching `sources.definition_reference` (`#/definitions/<name>`) names no entry under the spec copy's `sources.definitions_key` (`definitions`); reported once per reference and spec copy |

A contract's request and response shapes are generated from these definitions, so a reference that names none would leave the shape it stands for undescribed.

### source-requirements (`src/checks/source-requirements.mjs`)

The upstream body parameter location comes from `sources.body_parameter_location`. The source reader and generator select subtype values using `discriminatorValue` from the [shared Swagger configuration](../shared/swagger/config.json). Fresh output is read using `generated_contract_format` and the generator's vocabulary. The published reader inherits common field defaults from that format. Explicit `operation.contract_keys` settings take precedence over both those defaults and retired check-local copies. Enum domains use `enum.definition_keys`. An enum gives a tag a domain only when it is closed: its `values`, followed by the `value` of each object entry of its `deprecated_values`, since a deprecated value stays valid wherever the enum is used ([enum format](../../docs/formats/enums.md)). Every value of the domain counts both where every branch of a discriminator must list a requirement and where a tag may take no value outside the subtypes the source allows (`source_subtype_widened`). The names `deprecated_values` and `value` come from `enum.deprecated_values` (its `key` and `entry_keys.value`).


Compares what the source schema requires of a request body with what the contract enforces, for every live operation whose spec copy has a body parameter and whose contract body is an object. It walks the body schema itself (`src/corpus/source-schema.mjs`, `src/corpus/obligations.mjs`), apart from the generator's code: each property a schema requires is an obligation in the object that holds it, inside the array element, discriminator branch and enclosing objects where it applies, and a property that names one concrete subtype of a discriminated base allows only that subtype's tag. Each obligation is then looked for in two contracts (`src/corpus/enforcement.mjs`): the published one, and one generated afresh from the spec copy with `tools/update-operations/lib/contract/generate.mjs`. That way a requirement lost in the generator and one lost in the merged, hand-edited contract both fail.

An obligation counts as enforced by a `required_wrappers` entry at its path; by `required: true` on a member under the body root, inside an array element or inside a nested object, when every object from there down to it is required; by a discriminator at its path; by the branch that selects it listing it in `required`; or by every branch of a discriminator on its object listing it, with the tag allowing no other value. A requirement on a member no contract member can reach (the contract leaves its object out) holds already. One on a member carrying a key in `keys.uncontrolled` (a credential input, which Spotultra MCP accepts no control on), on an object only a branch requires when the branch lists none of its required members, or held in one branch but not in another branch sharing its parent object, cannot be written in the contract format and is reported as such. Reviewed differences from the source are listed, each with its reason, in `tools/rulings/source-requirement-exceptions.json`, and apply to the published contract and the fresh generation alike. The spec copy's `x-spotultra-member-groups` must also match the contract's `member_groups`.

| code | when |
| --- | --- |
| `source_requirement_missing` | the source requires a member where the contract does not enforce it |
| `source_subtype_widened` | a property names a concrete subtype, and the contract lets its tag take a value of another subtype (or any value, with no closed enum) |
| `source_requirement_exceeded` | the contract requires a member the source does not require there: `required: true`, an `always` wrapper on what is not required from the body root, a wrapper with no source requirement, or a branch requirement the branch does not have |
| `source_requirement_unrepresentable` | a requirement the contract format cannot state (on a credential input, an object only a branch requires and no required member of it enforces, or a requirement one branch has and another sharing its parent object lacks) and no exception gives its reason |
| `source_member_group_mismatch` | the spec copy's `x-spotultra-member-groups` and the contract's `member_groups` differ |
| `source_requirement_exception_unused` | an exception in `tools/rulings/source-requirement-exceptions.json` no longer matches a failure |

### contract-controls (`src/checks/contract-controls.mjs`)

Refuses a request-body control that Spotultra MCP would refuse to load, so a contract a regeneration broke fails here rather than on a user's machine. A credential input is a member carrying a key in `contract_controls.keys.credential` (`credential_input`).

| code | when |
| --- | --- |
| `contract_control_unresolved` | a `required_wrappers` path, a discriminator `path`, a branch member or a `member_groups` member names no body member (exactly, or as a flattened object) |
| `contract_control_on_credential` | a required wrapper or a member-group member is a credential input or lies under one, or a discriminator path overlaps one |
| `contract_member_group_invalid` | a member group's `choose` is not in `contract_controls.choose`, it has fewer than `minimum_group_members` distinct members, its members are not siblings or one ends in an array element, or one is a member the contract always requires |

### routing (`src/checks/routing.mjs`)

The routing check compares every indexed contract with the method and full path in its authoring specification. It groups live and retired operations by method and path, checks the selector against request members and requires every pair of siblings to be distinguishable. The plane named by `corpus.selectorPlane` in the updater configuration (OneLake) always carries conditions.

| code | when |
| --- | --- |
| `routing_operation_unknown` | An operation directory has no index entry. |
| `routing_operation_unreachable` | An indexed operation lacks a valid contract route or has the wrong identity. |
| `routing_route_mismatch` | No unique source operation agrees with the contract method and path. |
| `routing_selector_invalid` | A selector is missing, misplaced, malformed or inconsistent with its contract. |
| `routing_route_duplicate` | Two operations on the same route cannot be distinguished. |

### file-set (`src/checks/file-set.mjs`)

| code | when |
| --- | --- |
| `content_missing` | a root file, `enum/`, `items/` or a plane folder is missing or of the wrong kind (a symbolic link is neither a file nor a folder) |
| `plane_entry_unexpected` | a plane folder holds anything other than numeric folders |
| `operation_file_missing` | an operation folder lacks one of its ten files, or a retired operation one of its eight (all but `retirement.absent_files`) |
| `operation_entry_unexpected` | an operation folder holds any other file, folder or symbolic link. Search labels are allowed (`operation.search_labels` in `config.json`): a `dimensions/` folder holding only numbered label files such as `01.json`, and an `index-dimensions.json` file. |
| `retired_file_present` | a retired operation's folder holds one of `retirement.absent_files`: its value directory or value source |
| `enum_entry_unexpected` | `enum/` holds anything other than numeric folders and `index-enum.md`, or an enum folder holds anything other than `enum.json` and `mapping.json` |
| `enum_file_missing` | `enum/index-enum.md`, or an enum folder's `enum.json` or `mapping.json`, is missing |
| `item_file_missing` | `items/index.json`, or an item folder's `definition.json`, `evidence.md` or the file under `parts/` of a part marked `described`, is missing |
| `item_entry_unexpected` | `items/`, `items/definition/` or an item folder holds anything else, at any depth |

### documents (`src/checks/documents.mjs`)

| code | when |
| --- | --- |
| `json_invalid` | any `.json` file in the corpus content, derived files included, or the file of a described part, whatever its extension, does not parse |
| `document_header_mismatch` | a document's `document` differs from the configuration's `headers` for its kind |
| `document_identity_mismatch` | an operation document's `plane` or `spotultra_id` (`operation.identity_keys`) disagrees with its folder, or the `id` of an enum document (`enum.identity_key`) or an item document (`items.keys.id`) differs from its folder number |

### contract-path (`src/checks/contract-path.mjs`)

`operation.templates` lists the contract keys that are templates (`host`, `path`), each with the section that holds its members (`host_parameters`, `path_parameters`). The placeholders of a template are the matches of `operation.template_placeholder` (`{name}`). They must match the section's member names in order for every indexed operation, so a literal `host` has no `host_parameters`.

| code | when |
| --- | --- |
| `contract_host_parameters_mismatch` | the placeholders of `host`, in order, differ from the names of the `host_parameters` members, or `host` is not a string |
| `contract_path_parameters_mismatch` | the placeholders of `path`, in order, differ from the names of the `path_parameters` members, or `path` is not a string |

### names-by-opening (`src/checks/names-by-opening.mjs`)

Reads `names_by_opening` of every response variant of a contract. The shape in `names_by_opening.shapes` is closed, and the file name has the form Spotultra MCP takes.

| code | when |
| --- | --- |
| `names_by_opening_root` | the variant's root type is not `names_by_opening.binary` |
| `names_by_opening_shape` | the value is not a list, is empty or repeats an entry, or an entry has an unknown key, lacks a key, or holds a value of the wrong form |
| `names_by_opening_hidden` | an earlier entry's opening begins this one's, so this one is never reached |

### execution-identity (`src/checks/execution-identity.mjs`)

| code | when |
| --- | --- |
| `execution_identity_mismatch` | a key of `operation.execution_identity_keys` (`operation`, `execution_identity`) in `execution-identity.json` differs from the same key in the contract |

### value-directory (`src/checks/value-directory.mjs`)

Each record's `member` is resolved in the contract by the address rules described under `enum-usage`.

| code | when |
| --- | --- |
| `value_directory_malformed` | `members` is not a list, or a record has no string `member` |
| `value_directory_member_unknown` | a record's `member` resolves to no member of the operation's contract |

### enum-refs (`src/checks/references/enum-refs.mjs`)

| code | when |
| --- | --- |
| `enum_ref_unknown` | an `enum_ref` (`enum.ref_key`) anywhere in an operation contract or value directory names no `enum/{n}/enum.json` |
| `enum_ref_type_mismatch` | a contract member (or array items) carrying `enum_ref` has a `type` other than the enum's `type` |

### enum-usage (`src/checks/references/enum-usage.mjs`)

Each `usage` entry of `enum/{n}/mapping.json` names an operation (`plane_id`, as `{plane}/{id}`) and a member address (`member`). The address is resolved in that operation's contract: the section before `:` (`response` searches every response variant), `[]` steps into an array's items, `$root` or a leading `[]` starts at the section root, and a dotted name matches either a member whose name contains the dots or members nested under `members`.

| code | when |
| --- | --- |
| `enum_mapping_malformed` | `usage` is not a list |
| `enum_usage_malformed` | an entry lacks a string `plane_id` or `member` |
| `enum_usage_repeated` | an entry repeats the `plane_id` and `member` of an earlier entry of the same mapping |
| `enum_usage_operation_unknown` | `plane_id` is not an operation in the index |
| `enum_usage_member_unknown` | the member does not resolve in the operation's contract |
| `enum_usage_member_mismatch` | the member resolves but neither it nor its items carry `enum_ref` `n` |

### enum-mapping (`src/checks/references/enum-mapping.mjs`)

The opposite direction of `enum-usage`. Every `enum_ref` in a file named by `enum_ref_files` must be listed in `enum/{n}/mapping.json`: some `usage` entry with that operation's `plane_id` must resolve, by the `enum-usage` address rules, to the member that carries it or to that member's items. In the contract the carrier is the object holding `enum_ref`; in the value directory it is the contract member named by the record's `member`. An `enum_ref` that names no enum, or an enum whose `usage` is not a list, is left to `enum-refs` and `enum-usage`.

| code | when |
| --- | --- |
| `enum_mapping_member_unlisted` | an `enum_ref` is carried by a member that no `usage` entry of its enum resolves to for that operation; reported against the mapping, with the operation file and location |

### enum-register (`src/checks/enum-register.mjs`)

`enum/index-enum.md` is read as a Markdown table: lines starting with `|`, the first being the header, separator rows skipped. The header must equal `register_table.columns`. A row is keyed by its `register_table.key` cell and must match an enum folder; each column that has a `derived` value is compared with the enum's files:

| column | derived | value |
| --- | --- | --- |
| `Name` | `name` | `enum.json` `name`, a string |
| `Type` | `type` | `enum.json` `type`, a string |
| `Closed` | `closed` | `enum.json` `closed`, a boolean, as `true` or `false` |
| `Values` | `value_count` | the number of `enum.json` `values`, a list |
| `plane/ids` | `operation_count` | the number of distinct `plane_id` in `mapping.json` `usage`, a list |
| `Members` | `member_count` | the number of entries in `mapping.json` `usage` |
| `Status` | `status` | `register_table.status.unused` (`retired`) when `usage` is empty, otherwise `used` (`active`) |

`id` is the key and has no derivation. A cell is skipped when its file does not parse (`documents` reports that); when the file parses but the field is absent or of another type, the cell is reported as underivable.

| code | when |
| --- | --- |
| `enum_register_header_mismatch` | the table header differs from the configured columns, or there is no table; no row is checked |
| `enum_register_row_malformed` | a row has the wrong number of cells or a key that is not a numeric name |
| `enum_register_row_duplicate` | a row repeats the key of an earlier row |
| `enum_register_row_unknown` | a row's key names no enum folder |
| `enum_register_row_missing` | an enum folder has no row |
| `enum_register_source_invalid` | a derived column's source field is absent or of the wrong type in a file that parsed |
| `enum_register_cell_mismatch` | a derived column's cell differs from the value derived from the enum's files |

### enum-deprecated-values (`src/checks/enum-deprecated-values.mjs`)

Reads `deprecated_values` (`enum.deprecated_values.key`) of every `enum/{n}/enum.json` that parses; an enum without the key is skipped. The rules are the ones Spotultra MCP applies when it reads an enum (`packages/server-core/src/requests/enums.ts`), where one broken entry makes the whole enum invalid and every operation that uses it refuses with `operation_enum_invalid`. The entry shape in `enum.deprecated_values.shapes` is closed: `value` and `reason` required, `replacement` optional. `value` must have the enum's `type` by `enum.deprecated_values.value_types` (`string` text, `integer` a safe integer, `number` a finite number, `boolean` a boolean). `reason` is counted in Unicode characters, as the MCP counts it, against `reason_max_characters` (200).

| code | when |
| --- | --- |
| `enum_deprecated_values_malformed` | `deprecated_values` is present but not a non-empty list |
| `enum_deprecated_value_shape` | an entry is not an object, has a key other than `value`, `reason` and `replacement`, lacks `value` or `reason`, or holds a `reason` that is not text or a `value` or `replacement` that is not a single value; when an entry reports this, its other rules are not checked |
| `enum_deprecated_value_type` | an entry's `value` does not have the enum's `type` |
| `enum_deprecated_value_current` | an entry's `value` is also in `values` |
| `enum_deprecated_value_repeated` | an entry's `value` repeats the `value` of an earlier entry |
| `enum_deprecated_reason_blank` | an entry's `reason` is empty or only whitespace |
| `enum_deprecated_reason_long` | an entry's `reason` is longer than `reason_max_characters` Unicode characters |
| `enum_deprecated_replacement_unknown` | an entry has a `replacement` that is not in `values` |

### citations (`src/checks/references/citations.mjs`)

The scanner reads the visible label and the destination of an inline Markdown link separately, including when the label itself displays a URL or the next link is immediately adjacent. It treats an external destination as one reference. Angle brackets delimit the entire destination. An unbracketed destination ends at whitespace or its matching closing parenthesis. Local references match the longest configured prefix first. Quotes, backticks, angle brackets, and Markdown link destinations can delimit a local path containing spaces.

| code | when |
| --- | --- |
| `citation_missing` | a repository citation under the configured authoring directory or an additional citation root names a missing entry; a path ending in `/` must be a folder. Segments are compared with their exact case, so a file system that ignores case gives the same result, and a path into a `local_only` folder does not exist, so a local run gives the CI result. |

### cards (`src/checks/cards.mjs`)

Front matter is read as `key: value` lines, each value being the raw text after `key: `, as the MCP reads it. The checker reads the required keys and their order, quoting rules and capability pattern from `front_matter` in [config.json](config.json).

| code | when |
| --- | --- |
| `card_front_matter_invalid` | a card does not start with a `---` block of `key: value` lines separated by LF, each key once |
| `card_keys_mismatch` | the keys are not exactly `front_matter.keys`, in that order, followed in the card `front_matter.optional.card_index` selects by any of `front_matter.optional.keys` |
| `card_optional_blank` | an optional key has no text |
| `card_field_mismatch` | `plane` or `spotultra_id` (written in double quotes, `front_matter.quoted`) disagrees with the folder; `operation_id`, `method` or `host` with the contract's `operation`, `method` or `host` (`front_matter.from_contract`); or `document` with the card's own name |
| `card_capability_invalid` | `capability` is absent or does not match `front_matter.capability_pattern` (`domain/area/action`, no quotes) |

### card-agreement (`src/checks/card-agreement.mjs`)

| code | when |
| --- | --- |
| `card_field_disagreement` | a card's value for a key it shares with the operation's first readable card (normally `what-it-does.md`) differs from that card's; `document` is exempt |

### card-path (`src/checks/card-path.mjs`)

A card's `path` is the contract's `path`, followed, for an operation that needs a release flag, by `?{flag}={value}`. The flag is the contract's one required `query_parameters` member named in `release.switches` in `tools/upstream-refresh/config.json`, of type `release_flag.type` (`boolean`), so its value is one of `release_flag.values`. Which value the operation needs is fixed by two sources: the contract’s release selector when present (`null` meaning no query), and the release-flag parameters in the query of the `sources.full_path_key` (`x-spotultra-full-path`) annotation of its operation in the source spec copy. Measured on the corpus: 77 operations have a query, all `beta` or `preview`; 29 of them are options of a flag entry and agree with it; all 77 agree with the spec annotation. The 3 operations with an optional `beta` member (`fabric/32`, `317`, `827`) have no query.

| code | when |
| --- | --- |
| `card_path_mismatch` | `path` is absent, or `path` without its query differs from the contract's `path` |
| `card_path_query_mismatch` | the query is not exactly `{flag}={value}` for the contract's one required release flag, or is present when the contract has none |
| `card_path_flag_mismatch` | the query differs from the contract’s `?{flag}={value}` selector (no query for `null`) |
| `card_path_source_mismatch` | the release-flag parameters of the spec annotation's full path differ from the card's query |

### card-write-flag (`src/checks/card-write-flag.mjs`)

An operation is a read when its contract's `effect` is `write_flag.read_effect` (`read`), or when it has no `effect` and its `method` is one of `write_flag.read_methods` (`GET`, `HEAD`); otherwise it is a write. Every card's `is_write` (`write_flag.key`) must be `false` for a read and `true` for a write. Measured on the corpus as first committed, this held for 1,068 of 1,090 operations with no exception in any method; the other 22 were `effect: "read"` operations with cards saying `true`. A card whose front matter does not parse is left to `cards`.

| code | when |
| --- | --- |
| `card_write_flag_mismatch` | a card's `is_write` is absent or differs from the value its contract's `effect` and `method` give |

### retired-statement (`src/checks/retired-statement.mjs`)

The first paragraph under `retirement.statement.heading` (`## What it does`) of a retired operation's `retirement.statement.card` (`what-it-does.md`) is what Spotultra MCP shows as the operation's summary, so it is the retirement statement. A replacement is named when its `<plane>/<id>` occurs there, not followed by a digit. The front matter of a retired operation's cards is checked against its kept contract by `cards`, `card-agreement`, `card-path` and `card-write-flag`, as for every operation.

| code | when |
| --- | --- |
| `retired_statement_missing` | the card has no paragraph under the heading |
| `retired_statement_replacement_unnamed` | an operation in `replaced_by` is not named in that paragraph |

### retired-references (`src/checks/retired-references.mjs`)

Every value of a key in `retirement.reference_keys` (`operation`, `produced_by`), at any depth of a live operation's `retirement.value_source`, names an operation: `source.operation`, `produced_by`, `handed_over_by[].operation`, `state.operation`, `result.operation` and a condition's `resource.operation`.

| code | when |
| --- | --- |
| `retired_operation_named` | a live operation's value source names a retired operation; the message gives the location |

### service-refusals (`src/checks/service-refusals.mjs`)

Reads `service_refusals` of every operation's `service_refusals.value_source`; an operation without the key is skipped. The shape in `service_refusals.shapes` is the one Spotultra MCP validates (`config/sources/shape.json`, shape `service_refusal`, address form `request_address`): closed, so an unknown key fails as it does in the MCP. The MCP stops reading an operation's whole value source when one entry is outside the shape, and with it stops refusing the value, so a malformed entry would remove the protection without any error. The derivation proves the same member against the operation's inputs when it builds the file; this check proves the published file.

| code | when |
| --- | --- |
| `service_refusal_shape` | `service_refusals` is not a list, or an entry has an unknown key, lacks a required key, or holds a value of the wrong type or form (`values` empty or repeating a value included); when an entry reports this, its member is not looked up |
| `service_refusal_member_unknown` | an entry's `member` is not a member of the operation's contract at that address, so the MCP would never match a value to it |

### item-definitions (`src/checks/item-definitions.mjs`)

Reads `items/index.json`, every item folder and every `definition_ref` in a value source. The shapes are in `items.shapes` and are closed ([format](../../docs/formats/items.md)). When any shape fails, the other codes are not looked for.

| code | when |
| --- | --- |
| `item_definition_shape` | an item document has an unknown key, lacks a required key, or holds a value of the wrong type or form (a part's `path` that is not relative included) |
| `item_index_repeated` | two items share a value of one of `items.keys.distinct` |
| `item_number_unrecorded` | a number from 1 to `last_id` is neither an item nor a retired one |
| `item_number_reused` | a retired number is listed twice, or given to an item again |
| `item_number_beyond` | an item or a retired one has a number above `last_id` |
| `item_required_twice` | a part or a member has both `required` and `required_on` |
| `item_case_unused` | a statement holds only for a create, or only for an update, and no operation of that case refers to the item: no plan would show it. `items.cases` pairs each case with its text key and with `replaces` in the value source |
| `item_folder_missing` | an item in the index has no folder |
| `item_folder_unlisted` | an item folder is not in the index |
| `item_placeholder_repeated` | `placeholders` lists a name twice |
| `item_placeholder_unused` | `placeholders` lists a name that no part's `path` has as `{name}` |
| `item_part_member_unknown` | `for_file_name_in` names a member that no described part has at its top level |
| `item_definition_unknown` | a `definition_ref` names no item |
| `item_format_unknown` | a part names a format that an operation linked to the item does not allow |

### principal-pointers (`src/checks/principal-pointers.mjs`)

Finds, by rule, each pair of live operations on different planes that make the same change, where one takes a principal only as a Microsoft Entra object ID and the other takes a user's sign-in name, and requires each card to name the other. Nothing is listed by hand. The object-ID side has an input of kind `gap` with gap `external:microsoft-entra` whose name matches `principal_pointers.object_id.member`. The sign-in-name side has no such input and has a `person` input that accepts the form `user-principal-name` or whose name matches `principal_pointers.sign_in_name.member`. Two such operations are a pair when their `method` is the same and either their cards' `capability` is the same, or their paths are the same after the version prefix is removed, placeholders are made alike and the segment names in `principal_pointers.same_change.segments` are read as one name (each row gives its reason).

| code | when |
| --- | --- |
| `principal_pointer_missing` | the first paragraph under `## What it does` of the object-ID side does not name the sign-in-name side as `{plane} {id}`; or the `disambiguation.md` of either side has no `###` entry naming the other |
| `principal_pointer_unexplained` | such an entry does not contain the phrase `principal_pointers.choice.phrase` (`sign-in name`) |
| `principal_pointer_not_recorded` | the object-ID side's value-source file does not record the sign-in-name side under `sign_in_name.operations` of an input (`principal_pointers.recorded`), so a consumer cannot name it as data |
| `principal_pointer_not_a_pair` | a value-source file records an operation under `sign_in_name.operations` that this check's rule does not pair with it |

### identifiers (`src/checks/identifiers.mjs`)

| code | when |
| --- | --- |
| `guid_unlisted` | a GUID appears in a corpus content file and is not on `guid.allowlist`; reported once per file and GUID (lower-cased) with its number of occurrences |

`guid.pattern` finds two forms wherever they occur, including inside longer tokens and after percent-encoding such as `%2F`: 8-4-4-4-12 hexadecimal digits, and any run of 32 or more hexadecimal digits (a GUID without hyphens, alone or joined to other hexadecimal digits). A run whose length is in `guid.hash_lengths` is a hash, not an identifier: 40 digits is a git commit id and 64 a SHA-256 digest, the only runs of 32 or more digits in the corpus (868 occurrences of 10 values, all commit ids and digests cited in evidence cards). The allowlist holds publicly documented example GUIDs only; a run without hyphens matches an allowlisted GUID with its hyphens removed.

## Configuration

The checker reads operation and enum paths, the index, source directory, ordered card stems, and the operation ID and plane annotations from the [shared corpus layout](../shared/corpus-layout/config.json). The enum register path is relative to the repository root. The published rules filename comes from `vocabularies.rules_file` in the [derivation manifest](../derive-value-sources.manifest.json).

Checker settings name the layout roles for expected documents, headers and enum-reference scans. The retirement settings name the roles absent from retired folders. A `card_index` in the retirement or principal-pointer settings selects the corresponding stem from the ordered shared card list. Source citations cover the configured authoring directory and the additional citation roots.

[diagnostics.json](diagnostics.json) owns the checker’s CLI flag, report check names and diagnostic text. The contract-controls templates remain with their check settings. The checker reads its member-address tokens from `operation.contract_keys`, its shape descriptor names from `shape_types`, and its operation-reference boundaries from `operation_reference`.

`config.json`, the shared layout file and the retirement settings that `config.json` names in `retirement_config` hold the expectations the modules compare against: the planes (folder and in-file name), the numeric-name pattern, the local-only names and folders, the root files, the optional root files, the service-refusals file, key, entry shape and address form, the principal-pointer rule (which inputs make each side, the path prefix, the segment names read as one, and the cards and phrase checked), the operation files and cards, the contract keys the checks read, the operation identity keys, the keys `execution-identity.json` shares with the contract, the path placeholder pattern, the release-flag rule, the card front matter keys, quoting, capability pattern and contract-derived keys, the enum layout and keys, the item definitions' keys, shapes and patterns, the `document` expected of each document kind, the files searched for `enum_ref`, the rule that makes an operation a read for the cards' `is_write`, the register's columns, key, derived values and status words, the `deprecated_values` key, entry shape, reason limit and value types, the retirement marker's fields, date form, absent files, statement card and heading and the value-source keys that name an operation, the deprecation marker's key, fields, date field, date form, code prefix and messages and the marker it may not sit beside, the source spec prefix and annotation keys, the citation pattern, and the GUID pattern, hash lengths and allowlist. Change the configuration, not the modules, when an expectation changes. The tool reads nothing outside this repository.

## Layout

```
cli.mjs                  entry point: arguments, run, print, exit status
config.json              expectations
src/arguments.mjs        --corpus parsing
src/check-corpus.mjs     reads the corpus, runs every check, builds the report
src/order.mjs            natural ordering of names
src/corpus/              reading the corpus: the content and source spec trees, local-only filtering, cached documents,
                         exact-case path lookup, layout helpers, the index and enum inventory, contract member addresses,
                         value directory records, contract selectors, spec annotations, card front matter,
                         Markdown tables and sections, retired operations, text scanning
tools/shared/retirement/marker.mjs the rules of a retirement marker, shared with tools/update-operations
src/checks/              one module per check, the registry that orders them, the failure shape, the closed-shape
                         validation three checks share
src/report/report.mjs    report building and formatting
tests/                   node:test suites; tests/support builds a small corpus in a temporary directory
```

## Tests

```bash
node --test tools/check-corpus/
```

The tests run offline. Each one builds a small, sound corpus in the system temporary directory (`tests/support/fixture-corpus.mjs`), breaks it where the test needs, runs one check and removes the directory. Every check has a passing case and at least one case that breaks the fixture and expects each of its failure codes. `tests/cli.test.mjs` runs the command itself, confirms the exit status, that repeated runs print identical output, and that the corpus is unchanged afterwards.

## Adding a check

1. Measure the real corpus first, so the rule matches what is there.
2. Put any new expected value in `config.json`.
3. Write `src/checks/{name}.mjs` exporting `{ name, run }`, where `run(corpus)` returns a list of `failure(code, file, message)` from `src/checks/failure.mjs`. Use the readers in `src/corpus/` rather than reading files directly; add a reader there when a second check would need the same logic.
4. Add it to `src/checks/registry.mjs`; its position is its place in the report.
5. Add `tests/{name}.test.mjs` with a passing case on the fixture and a case that breaks the fixture and expects the new codes. Extend `tests/support/fixture-corpus.mjs` if the fixture lacks what the check reads, keeping every other check passing on it.
6. Document the codes in this file.
