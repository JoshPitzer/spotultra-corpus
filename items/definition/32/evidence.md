# Item definition 32: org-app

## Source

- [Org app definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/orgapp-definition): the parts and every setting of `definition.json`. The spec copy links to `org-app-definition` instead, an address that does not exist.
- [JSON schema 2.0.0](https://developer.microsoft.com/json-schemas/fabric/item/orgapp/definition/orgAppDefinition/2.0.0/schema.json), which the article's example names: the value of `$schema`, the limits, the form of a color, the image types and what a section may hold.
- [Get started with org apps](https://learn.microsoft.com/en-us/power-bi/explore-reports/org-app-items): what an app may hold, and the access it gives.
- [CI/CD for org apps](https://learn.microsoft.com/en-us/power-bi/developer/embedded/org-app-cicd): the versions of the definition, and that an app needs an audience.

## Service behaviour

Tested on 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates and updates of org apps that held a report, a semantic model and notebooks, in the app's workspace and in another one. Each result is what Fabric answered, or what it returned when the definition was read back, or what the portal showed to the author. Several accepted cases were sent together, each on its own element. Most refusals came from updates; a create without `$schema` was refused as an update was.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `folderObjectId` is the ID of the workspace | The source says it is the folder that holds the item. When it was left out, Fabric filled in the workspace ID, for an item in the workspace root and for one inside a folder |
| `folderObjectId` can be left out for an item in the app's own workspace | The source requires it. Fabric filled it in. For an item in another workspace it stored nothing in its place. Microsoft's page on org apps says an app packages items of its own workspace; Fabric accepted items of another one |
| An app made through the API has no audience | Microsoft's pages say a new app always comes with one, and to create at least one with version 2.0.0. After several creates, the workspace's list of audiences held none for the new apps. In the portal, an app with an overview, a section and a link but no audience opened and said it had no items. The same app with an audience that listed them showed them all |
| `definition.json` is `required` | The source requires it. A create without a definition, or with `.platform` only, was accepted and gave an app with no elements |
| A wrong `folderObjectId` or `itemId` is not refused | An unknown ID and the ID of a real folder were accepted as `folderObjectId`, and an unknown `itemId` was accepted. Each was stored as sent |
| `itemId` is required | The source requires it or `itemLogicalId`. An item with neither was accepted and stored without an ID, so it names nothing |
| `itemType` is Fabric's type name in its exact case | The definition article gives no list. The page on org apps names reports, paginated reports, notebooks, Fabric Apps, maps and real-time dashboards. `Report`, `Notebook` and `SemanticModel` were accepted. An invented type and `notebook` were refused. A type that does not match the item was accepted |
| `hidePagePane` works only with `independentPageNavigation` | The source says the navigation pane then leaves out the report pages. Alone it changed nothing: the pages were still listed there. With both, the separate pane of pages was gone, the pages did not come back in the navigation pane, and nothing on the screen led to the second page |
| `isHidden` on an element only takes it off the overview | The source says users do not see the element. In the portal it was not on the overview, but still in the navigation pane, because its audience listed it as visible. With the reference hidden as well, or hidden in the audience alone, it was in neither |
| `linkType` is not required | The source requires it. Fabric stored `embedded` when it was left out |
| `body` and `showTheme` are not required | The source requires both. Without `body` Fabric stored `null`; without `showTheme` it stored `false` |
| `$schema` 1.0.0 | Accepted and stored as sent. The entry gives only 2.0.0, because Microsoft says 1.0.0 does not support audiences |

- `definition.format` with the value `OrgAppV1` was refused with `InvalidDefinitionFormat`, on a create and on an update. Everything else was sent without a format.
- `definition.json` under another part name was read as if the name were right. Members Fabric does not know, and members of another element type, were dropped without an error.
- Several overviews were accepted in one app. The page on org apps allows one.
- An element with `isHidden` was still stored as visible in an audience that lists it.
- Deleting an app deleted its audiences.
- Two elements with the same `elementId` were accepted, in one list and across a section.

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `$schema` and `elements` | Without either, refused with `InvalidContent`. An empty `elements` is allowed |
| An app opens in the portal | Apps with an audience opened and listed their elements, among them one with the optional members left out and one without an overview. The overview, `newtab` and `embedded` links and notebooks opened, also a notebook in a folder of another workspace |
| A report in an app | Drew its chart and its table with the right values, at the top of the app and in a section |
| `theme` and `logo` | The theme colors were applied. A PNG logo showed beside the name of the app |
| `isCollapsed` | The navigation pane was closed when the app opened, and its button opened it |
| `isHidden` of the navigation pane | No pane and no button. Only the overview led to the other elements |
| `independentPageNavigation` | The report pages stood in a pane of their own, beside the navigation pane |
| At most 1000 elements | 1000 were accepted and 1001 refused |
| `elementType` | The four values were accepted. Another value, and none, were refused |
| `elementId` | Refused when left out, when not a GUID and when all zeros |
| `displayName` | Refused when left out and at 257 characters. 256 were accepted |
| `url` | Refused when left out, when it starts with `http://` and at about 2050 characters |
| `linkType` | `embedded` and `newtab` were accepted. Another value was refused |
| `header` | Can be left out. Refused without `title`, with a blank `title`, and with a `title` or a `body` of 2501 characters. A `body` of 2500 was accepted |
| A section | Refused without `elements` and with a section inside. Accepted when empty and with an overview, a link and an item inside. `isHidden` on it was dropped |
| `theme` | Refused without any one of the five colors, with `#FFF` and without the `#` |
| `logo` | A PNG and a JPEG were accepted, and a PNG of 60,030 characters. One of 60,036 was refused with the limit 60,032. SVG and base64 text without the `data:` prefix were refused |
| The other settings | Every boolean was stored as sent, and all of `settings` can be left out |
| An update replaces everything | Settings and elements left out were removed |

### Not tested

- `audienceSettings` in the portal. It needs an app with several audiences.
- An item of another workspace without `folderObjectId`, and whether users other than the author can open an item of another workspace. The second needs a person in an audience.
- Who can open an element with `isHidden`. It needs a person in an audience.
- `itemLogicalId` with an item that got its logical ID from Git. It needs a workspace whose Git connection is initialized.

## Decisions

- `itemLogicalId` is left out, because it breaks the element. Fabric did not look the item up by it, but stored the value as `itemId`, without an error and in place of an `itemId` sent with it. It did so with an unknown ID, and with the real logical ID of an item in the same workspace, set with `fabric/802`, on a create and, minutes later, on an update.
- `.platform` is left out. The source marks it as optional, and no create or update needed it.
- `definition.format` is not mentioned, because no accepted value is known and none is needed.
- The limits of `elements`, `displayName` and `url` are left out. A real value seldom meets them.
- Defaults are left out. Every optional boolean is `false` when not sent, according to the source.
