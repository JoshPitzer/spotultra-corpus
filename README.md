# SpotUltra corpus

Spotultra MCP reads this reference corpus for Microsoft Fabric, Power BI and OneLake REST operations and Microsoft Graph directory lists that look up a user, group or service principal by name. [index.json](index.json) records the operation count, groups the IDs by plane and identifies retired operations. Each live operation has a contract, six prose cards, an execution identity, a value directory and a derived value-source file that says where every input's value comes from. When Microsoft retires an operation, its stub keeps the contract, execution identity and cards. Its cards and index entry identify the replacement or explain why there is none. The index uses `replaced_by` or `no_replacement` as described in [the index format](docs/formats/index.md).

## How Spotultra MCP uses it

Spotultra MCP is a gateway that gives an AI client one signed-in connection to a user's Power BI and Fabric tenant. Its api-operations server reads this corpus as it is: a client model finds an operation, learns where each input's value comes from, and has the server plan a chain of operations backward from a goal and run it.

- **What is installed.** The MCP's setup clones this repository into the user's data folder at `spotultra-data/_operations`, as a sparse checkout of the corpus content only: `index.json`, `routing-index.json`, `value-source-rules.json`, `enum/` and the plane folders that `index.json` lists, and `capability-gaps.json` once the MCP build lists it. `tools/`, `docs/`, `.github/` and the root documents never reach a user.
- **main is live.** Installs follow the default branch. There are no releases or tags: every commit on `main` is what `corpus update` delivers to installed copies.
- **How updates reach users.** Nothing is pushed to them. The client runs `corpus check` to see what an update would change and `corpus update` to apply it.
- **The reader is strict.** The MCP rejects unknown keys and unknown values of the vocabularies that drive its behaviour, so a change of shape breaks it. No file carries a format version; [docs/compatibility.md](docs/compatibility.md) says what the MCP reads from each file and the order for a change of shape.

## Layout

```
index.json                       operation ids per plane, each with its source spec, and the retired ones marked
routing-index.json               method + path → operation
value-source-rules.json          rules applied to every value-source file             derived
capability-gaps.json             capabilities Microsoft offers no API for, and the nearest operations
enum/{n}/enum.json, mapping.json one enum and where it is used (396 enums)
enum/index-enum.md               the enum register
{plane}/{id}/                    plane folders and operation IDs are listed in index.json
  operation-contract/operation-contract.json                  request and response contract
  operation-contract/operation-contract-value-directory.json  instructions for filling inputs        live operations only
  operation-contract/operation-contract-value-source.json     where each input's value comes from   derived, live operations only
  execution-identity.json        which kinds of identity can call the operation
  what-it-does.md, when-to-use.md, use-cases.md, search-terms.md, evidence.md, disambiguation.md

tools/                           maintenance only, never installed
  derive-value-sources.mjs       derives, writes and checks the value-source layer
  derive-value-sources/          derivation modules and maintained client instructions
  derive-value-sources.manifest.json  the value-source shape
  derive-value-sources.md        how the derivation runs and how the manifest records its shape
  derive-tests/                  tests of the derivation against small corpora
  check-corpus/                  structural check of the hand-edited files
  rulings/value-source-rulings.json         reviewed rulings, each with a reason
  rulings/source-requirement-exceptions.json  reviewed differences between a contract and its source's requirements
  sources/authoring/{family}/actions/*.json source API specs cited by index.json
  upstream-refresh/              comparison with Microsoft's current API surface
  update-operations/             applying upstream changes to the corpus: specs, contracts, indexes, enums, retirements
  card-sources/                  sources of the text quoted in the cards: measure, re-attribute, check
  job-tracking/                  how an accepted job is followed: build the spec copies' x-spotultra-tracking, check every success answer
  rulings/job-tracking-rulings.json         reviewed job-tracking rules and answer exceptions, each with a reason
docs/                            maintenance only, never installed
  value-source-format.md         format and rules of the value-source layer
  formats/                       one page per file type
  compatibility.md               compatibility policy with the MCP for every file type
  upstream-refresh.md            process for comparing with Microsoft's current API surface
.github/workflows/check.yml      runs the checks on every push and pull request
AGENTS.md, CHANGELOG.md, CONTRIBUTING.md, LICENSE, NOTICE, README.md, .gitattributes, .gitignore
```

## Derived files and sources of record

Two kinds of file are produced by tooling: every `operation-contract-value-source.json` and `value-source-rules.json`. `tools/derive-value-sources.mjs` writes them from the contracts, the source specs, the rulings table and the maintained client instructions; they are never edited by hand. To change one, change a ruling or the input it is derived from, and rebuild.

Everything else in the corpus (the indexes, enums, contracts, value directories, execution identities and prose cards) is not derived: this repository is its source of record. `tools/update-operations` brings it in line with Microsoft's specifications, and prose and judgement calls are edited by hand; [CONTRIBUTING.md](CONTRIBUTING.md) gives the procedure.

Citations in the corpus (in `index.json`, `execution-identity.json`, every evidence card and seven other cards) name source specs by their path in this repository, `tools/sources/authoring/{family}/actions/{file}.json`; [index.json](index.json) gives the spec path for each operation. The OneLake evidence cards and execution identities also cite Microsoft documentation pages by their path in Microsoft's documentation repository, which is not part of this one.

## Running the checks and the build

Node.js 18 or later, with no packages to install. Run from the repository root:

```bash
node tools/derive-value-sources.mjs --mode check   # value-source layer
node --test tools/derive-tests/                    # tests of the value-source derivation
node tools/check-corpus/cli.mjs                    # structure of the hand-edited files
node --test tools/check-corpus/                    # tests of the structural check
node tools/card-sources/cli.mjs check              # quoted text in the cards names an open source
node tools/job-tracking/cli.mjs check              # every answer that can say work remains has its rule or a reviewed exception
node tools/derive-value-sources.mjs --mode build   # rewrite the derived files
```

The derivation has four modes:

- **check** writes nothing. It exits non-zero when a derived file is missing or stale, or when any rule check fails.
- **build** writes nothing while any check fails. Otherwise it writes only the files that changed; a repeat build writes 0 files.
- **report** prints counts and a sample of failures.
- **dump** (`--out <file>`) writes every derived document to one file, for comparing before and after a change. Name it `*.dump.json`; that pattern is git-ignored.

Every default path is inside this repository. `--corpus <dir>`, `--rulings <file>` and `--sources <dir>` override them, for example to run against a scratch copy. No mode runs without the source specs.

## Working here

- [AGENTS.md](AGENTS.md): the standing work rules for AI agent sessions, which hold for anyone changing this repository.
- [CONTRIBUTING.md](CONTRIBUTING.md): how to add, change, deprecate and retire an operation with the tooling.
- [CHANGELOG.md](CHANGELOG.md): every change to corpus content, newest first.
- [docs/compatibility.md](docs/compatibility.md), [docs/formats/](docs/formats/) and [docs/value-source-format.md](docs/value-source-format.md): what each file holds.
- [LICENSE](LICENSE): PolyForm Shield 1.0.0. See also [NOTICE](NOTICE).
