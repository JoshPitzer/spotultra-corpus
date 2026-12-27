# Item definition 47: custom-stream-connector

## Source

The article the specification links to (`custom-stream-connector-definition`) returned 404 on 2026-12-23. The entry rests on these Microsoft pages instead:

- [Starter kit README](https://github.com/microsoft/fabric-event-streams/blob/main/Custom%20Stream%20Connector/starter-kit/README.md), "Deploy with the Fabric REST API" and "Release a new version": the three parts, the members of `connector.json`, the effect of the icon, which version new sources use, and that settings cannot be sent. "Platform constraints" and "Troubleshooting": one ZIP, unique JAR names, exactly one connector class, and how a class is found.
- [deploy-fabric.ps1](https://github.com/microsoft/fabric-event-streams/blob/main/Custom%20Stream%20Connector/starter-kit/scripts/deploy-fabric.ps1): a create with these parts, through the generic items endpoint, without `format` and `.platform`.
- [Create Custom Stream Connector](https://learn.microsoft.com/en-us/rest/api/fabric/customstreamconnector/items/create-custom-stream-connector) and [Update Custom Stream Connector Definition](https://learn.microsoft.com/en-us/rest/api/fabric/customstreamconnector/items/update-custom-stream-connector-definition): the format `CustomStreamConnectorDefinitionV1`, the limit of 128 MB for all parts together, and samples with the same paths.
- [customStreamConnector specification](https://github.com/microsoft/fabric-rest-api-specs/tree/main/customStreamConnector): samples of `connector.json` with the same two members, and of packages under a `.jar` path.
- [Develop and deploy with the starter kit](https://learn.microsoft.com/fabric/real-time-intelligence/event-streams/custom-connector-develop-deploy-starter-kit): what the package holds, and the settings after an upload through the API.

## Service behaviour

Tested on 2026-12-24 (UTC) in a development tenant, with creates and definition updates that differed in one part or setting, each accepted one read back, a few updates together with the next one. The packages held small connectors compiled for the tests. No connector was run. Unless another code is given, a refusal was `EventStreamBadWebRequest` with a message that names the cause.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| Stored versions stay on an update | The README says an update replaces the whole definition and needs the existing parts again. Updates that sent only a new version, or only `connector.json`, kept every stored version |
| Stored versions cannot be changed | Other content under a stored version was refused, and so was the same content under another file name. The same content under the same name was accepted |
| Leaving out the icon removes it | Seen on updates with and without a package |
| `connector.json` is required | A create and an update without it were refused |
| `defaultVersion` needs its package in the same request | Refused on a create and on an update, also when the version was already stored |
| `defaultVersion` left out | A create stored no default, and adding a second version without it still stored none. An update kept the stored default |
| `connectorDescription` left out of an update | The stored description was cleared |
| `version` is `v` and a whole number from 1 | As `defaultVersion` with a matching folder, `v1`, `v2`, `v3` and `v10` were accepted. `release`, `1.0.0`, `vabc`, `v1.0`, `v0` and `V1` were refused. `v01` was accepted, and no new version was stored. With `defaultVersion` left out, the folders `release` and `v0` were refused too |
| One package for each version | Two files in one version folder were refused |
| A `.jar` can be sent instead of a ZIP | The README and the script send a `.zip`, the specification samples show a `.jar`. The connector's own JAR was accepted under a `.jar` path. The ZIP was refused under a `.jar` path and under a `.txt` path |
| At most one icon | Two were refused |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| Package path | A package directly in `CustomConnectorPackages/`, or in a folder below the version, was refused |
| Exactly one source connector class | A package with two was refused. So were a JAR without one and a file that was no archive |
| JAR files | Accepted at the root of the ZIP and in a folder, and with a second JAR beside the connector's |
| No two JAR files with the same name | Refused when a JAR without a connector had the connector JAR's name in another folder: no connector was found |
| Class registration | Without a `META-INF/services` file, a class with `Connector` in its name was found and one without it was not |
| No format | `definition.format` can be left out. `CustomStreamConnectorDefinitionV1` was accepted too, on a create and an update |

### Also seen, not in the entry

- A create without a definition, or with only an empty `connector.json`, makes an empty connector.
- An update refused because a stored version differed had still changed the description and the icon. One refused because its package held no connector had not stored that version.
- A part at any other path was ignored without an error: an icon in the root, and a package under another folder name.
- A PNG icon was stored, a `.txt` file was refused, and an SVG file that held no SVG was stored.
- An unknown member of `connector.json` was dropped. Text that is not JSON was refused.
- A package name with spaces and parentheses was accepted.
- A package of 100 MB before encoding, about 133 MB in base64, was stored, so the limit of 128 MB does not count the encoded bytes. One of 130 MB ended in HTTP 500 without a reason, and was not stored. It was sent once.

### Not tested

- Running a connector, the default version and icon in an eventstream, and the data converter. An eventstream source needs a connection of type `CustomStreamSource`, and an eventstream with an invalid connection ID was refused with `DataSourcesValidationError`. This needs such a connection (any server address, placeholder Basic credentials). With it, also test a source on a connector that has no default version.
- That no part can carry the settings, which settings Fabric takes from the package, and that the converter is None. The definition does not show them. In the portal, open the connector with several versions and look at the settings of each.
- Whether settings designed for a stored version survive an update. This needs settings changed in the portal first.
- How a PNG icon looks in the portal.
- The exact size limit. The entry states no limit.

## Decisions

- `.platform` is left out. No create or update needed it.
- The `.jar` path is left out: a ZIP always works.
- The effect of a missing icon is left out: it is untested, and no request depends on it.
- The package is not marked as required: an update can do without it.
- The size limit is left out. It holds for the request, and stored versions need not be sent again, so requests do not grow with each release.
- The rest of the package rules (runtime version, Kafka libraries to leave out, class registration) are left out: they concern building a connector.
- The `value.converter` setting for structured output and `ClassName` are left out: they belong to the eventstream that uses the connector.
- That the data converter starts as `None` stands under `on_create`.
