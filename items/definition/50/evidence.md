# Item definition 50: postgresql-database

## Source

Read on 2026-12-23.

- [PostgreSQL database definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/postgresql-database-definition): the format, the parts, the layout of the archive, the manifest and the rules for `main.sql`.
- `tools/sources/authoring/databases/actions/postgresql-database.json` (spec copy): exactly one `definition.pgschema` part, what an update does, and `allowTableRebuild`.
- [Limitations for Microsoft Fabric HorizonDB](https://learn.microsoft.com/fabric/database/horizondb/limitations): the regions where the service is available. That HorizonDB database is the portal's name for this item type is read from Microsoft's page on creating one, which asks for permission to create PostgreSQL database items.

## Service behaviour

Tried on 2026-12-23 (UTC) in a development tenant. No database could be created, so no rule in the entry has been tested.

| Request | Result |
| --- | --- |
| A create with a `definition.pgschema` archive written from the entry, with files in every folder it names | Refused with 403 `FeatureNotAvailable` |
| A create with only a display name | Refused with the same error, so the refusal does not concern the definition |
| The list of PostgreSQL databases | Answered, and empty |

The workspace's region was in the group the limitations page gives as planned from 2026-12-15, not in the groups it gives as available. The tenant's settings did not list the switch *PostgreSQL database (preview)* that the spec copy requires. Fabric's error does not say which of the two is the cause.

### Not tested

Everything below needs a PostgreSQL database. That takes a workspace on a supported capacity in a region where the service is available, a tenant home region where it is available, and the tenant switch on for the caller. Every rule in the entry rests on the sources until then:

- `definition.pgschema` is required, and is a ZIP.
- The archive has no directory entries, and its files are UTF-8.
- `manifest.json` is at the root with exactly the three members and values given.
- `main.sql` is at the root and holds only blank lines, comments and `\i` lines. Each other file is included once, by its path from the root, in dependency order.
- The other files are at `{schema}/{kind}/{file}.sql`, with the kinds listed. They are not empty and hold no `\i`.
- Missing schemas are created without `CREATE SCHEMA`.
- Paths are unique regardless of case.
- An update replaces the whole schema. A schema that differs is refused without `options.allowTableRebuild`, and with it data may be lost.

Also to test:

- `definition.format` as `pgschema`, and left out.
- A wrong part name, and an archive that breaks a rule: refused, or accepted and reported as a success.
- An update that leaves out an object: whether it is dropped. The rows of a table that is left out, changed or unchanged: whether they are kept. The rows need a PostgreSQL client signed in as the database's creator.
- An update with a `.platform` that has another display name, with `updateMetadata` and without.
- An unqualified object name in an SQL file.

### What the source leaves open or contradicts

- **Objects left out of an update.** The spec copy says an update overrides the schema. It does not say outright that an object left out is dropped.
- **Folders.** The article lists the folders as what Get Definition returns, and does not say whether a create refuses another folder. The entry gives the listed ones.
- **`CREATE SCHEMA`.** The article excludes it from `main.sql` and does not say whether another file may hold it.
- **Extensions and other objects.** No folder is listed for an extension or another kind of object, and the article does not say what happens to one.
- **Dependencies in a circle.** The article does not say how to order files that depend on each other.
- **The display name.** The article says it cannot be changed, and that a `.platform` with another name is refused with `PostgreSQLDatabaseDisplayNameCannotBeChanged`. The spec copy says an update with `updateMetadata` sets the name from `.platform`, and that the item's own update operation changes it.
- **Unqualified names.** Neither source says whether an object name in an SQL file must carry its schema. The article's samples do.
- **A failed update.** The spec copy says an update with `allowTableRebuild` is not guaranteed to be atomic, so a failed one may leave part of the change.

## Decisions

- `.platform` is left out: the source marks it as optional.
- The archive is stated in a note, because its files are not parts of the definition and cannot be described as parts.
- The format is left out: `pgschema` is the only value in the contract, and the source says it is the default.
- The detailed path rules (no `:`, and no empty, `.` or `..` segment) are left out: a path of the form given does not break them unless a name holds a `:`.
- What the SQL files hold is the client's design and is not described.
- The size limit of 128 MB for all parts is left out: it concerns the request, and the operation cards state it.
