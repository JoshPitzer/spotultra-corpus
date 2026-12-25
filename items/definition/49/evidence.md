# Item definition 49: playbook

## Source

- [Playbook definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/iq-playbook-definition): the format, the one part, its two members and the rules for section paths.
- [Definition structure](https://developer.microsoft.com/json-schemas/fabric/item/iqPlaybook/definition/definitionStructure/1.0.0/definitionStructure.json): the part `definition.json`, exactly once.
- [PlaybookV1 schema](https://developer.microsoft.com/json-schemas/fabric/item/iqPlaybook/definition/playbookV1/1.0.0/schema.json): both members are required, no others are allowed, `$schema` has one value, and the syntax of a section path.
- `tools/sources/authoring/playbooks/actions/playbook.json` (spec copy): what an update does, and that the section operations start a path with the playbook's display name.

## Service behaviour

Tested on 2026-12-24 (UTC) in a development tenant, with creates and updates of playbooks that differed in one part, member or path. The stored definition was read with the general item definition read (fabric/365), and sections and their content with the playbook's section reads.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| The part is `definition.json` | The spec copy names it `PlaybookV1.json`. Fabric refused that name with `CorruptedPayload` (`UnsupportedStructure`), on create and on update, and returns `definition.json` when the definition is read |
| A create needs a definition | The spec copy says a create without one makes an empty playbook. Fabric refused it with `MiqPlaybookCreationDisabled` in two workspaces, while creates with a definition succeeded. The message says playbook creation is not enabled, so this may depend on the tenant |
| `sections` leaves out the display name | Not stated in one place by the sources. Fabric stores the paths without it. An update whose paths all started with the display name, listed as a section itself, was accepted: it made new sections one level down and deleted the existing ones with their content. Without the display name as a section, it was refused with `MissingParent` |
| Every ancestor is listed | The article leaves the check to the application. Fabric makes it: a path without its parent was refused with `MissingParent`, on create and on update |
| Characters in a name | The article sets no rule. On an update, Fabric refused each of `\ " : ? * < > \|` with `InvalidPath`. Letters with accents, Japanese characters, spaces and other punctuation, `%` and `#` among them, were accepted and stored as sent |
| A name has at most 255 characters | The article sets no limit. On an update, 255 was accepted, and 256 was refused with `HierarchyLimits` |
| At most 1,000 sections | The article sets no limit. On an update, 1,000 were accepted, and 1,001 were refused with `HierarchyLimits` |
| A name does not start with `_` | Not in the article. On an update, `_a` and `_context` were refused with `InvalidPath`, and so was `_context` under another section. `_context` is the folder that holds a section's content |
| Paths are unique, ignoring case | The article says only that they are unique. On an update, two paths that differed in case were refused with `DuplicatePath`, as was the same path twice on a create |

A dot at the end of a name was dropped without an error, and a space at the start or end was refused with `InvalidPath`. The entry leaves both out.

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `definition.json` is required | An update with only `.platform` was refused |
| `$schema` is required and has one value | Left out, or with another version in the address, it was refused with `UnsupportedStructure` |
| `sections` is required | Left out, it was refused with `MissingSections`. `[]` made a playbook with no sections |
| Slashes | A slash at the start or end, an empty segment and an empty path were refused with `InvalidPath` |
| An update deletes what is left out | A section left out was deleted with its group and context. Sending its path again later made an empty section. `[]` deleted every section |
| A changed path deletes the section; a rename keeps it | The changed path is the display name case above. A section renamed with fabric/927 kept its group, its context and its child section |
| Sections sent again keep their content | The description, group and context of a section that stayed in the list were unchanged |

### Also seen, not in the entry

- A member or a part that the sources do not name was refused with `UnsupportedStructure`.
- A child may be listed before its parent. Fabric stores the paths in its own order.
- 20 levels of sections were accepted, and 50 were refused with `HierarchyLimits`. Two levels with names of 255 characters were accepted, and four failed. The entry leaves both limits out, because real use does not reach them.
- `definition.format` was accepted as `PlaybookV1`, on a create and, on 2026-12-25 (UTC), on an update, and when left out.
- The playbook's own definition read (fabric/899) returned `definition.json`, with `$schema` and the sections, and the format `PlaybookV1`.
- An update with `.platform` beside `definition.json` was accepted.

### Not tested

- The exact largest number of levels and longest whole path.
- An update of a section with role assignments. It needs a role given to someone.

## Decisions

- `.platform` is left out. No create or update needed it.
- The rules for slashes and `[]` for no sections are left out: the example path and the type show them.
- The rule that no other members are allowed is left out: a client sends only the members described.
- The descriptions, content and roles of sections are not part of the definition. Other playbook operations set them.
- The article calls the item type `IQPlaybook`. Fabric returns `Playbook`.
- That a create needs a definition stands under `on_create`.
