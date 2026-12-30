# Change Log

## #.#.#

## Added

- Add the `Theme` scope: `IThemePlugin` and `IThemeItem` — interface themes drawn over the
  light or the dark theme of the portal (`ThemeBase`) with a palette of colors by role
  (`IThemePalette`), picked on the Interface theme tab of the profile and, for a plugin
  installed for the whole portal, shown as preview tabs in Customization, Appearance
- Add the "Theme" scope to `create-docspace-plugin`
- Add `Actions.showHtmlInFrame` with `IMessage.htmlFrameProps` (`IHtmlFrame`), and
  `showHtmlInFrame` in `PluginActions` — show HTML a plugin does not control (a mail body,
  an HTML file) in one of its frames on the portal's html-frame page, where its images,
  styles and fonts load from any site without touching the portal's CSP
- Add `itemSecurity` to `IInfoPanelItem` — the tab is shown only when the selected file,
  folder or room has every listed right, as `itemSecurity` in `IContextMenuItem`
- Add `roomType` to `IInfoPanelItem` — the tab is shown for a selected room only when its
  type is listed
- Add `itemId` to `IInfoPanelItem` — the tab is shown only for the listed files, folders
  or rooms, as `itemId` in `IContextMenuItem`
- Add `roomType` to `IContextMenuItem` — the item is shown in the context menu of a room
  only when its type is listed
- Add `users` and `groups` to `IArticleNavigationItem` — the sidebar entry is shown only
  to the listed users and the members of the listed groups
- Add `dashboardCard` (`IDashboardCard`) to `IArticleNavigationItem` — the item is also shown
  as a card in the apps block of the Home page, with the item's label, icon and access
- Add `Section.DeveloperTools` and `developerToolsCard` to `IArticleNavigationItem` — the item
  gets a page in the Developer Tools sidebar and a card on its overview; an item without
  `appears` stays out of Developer Tools
- Add `badge` and `notifications` (`INotificationPanel`, `INotification`,
  `INotificationAttachment`) to `IArticleNavigationItem` — a counter on the sidebar entry and a
  panel with the plugin's own messages that opens from it
- Add the `ArticleBadge` scope: `IArticleBadgePlugin` and `IArticleBadgeItem` — messages on the
  badges of the portal's own sidebar sections (Files, Rooms, Forms, AI Chat), above the new
  files in the same panel, `Actions.updateArticleBadgeItems` and
  `PluginActions.updateArticleBadgeItems` to redraw them
- Add `rooms` to `IArticleBadgeItem` and `roomId` to `INotification` — a number on the rows of the
  rooms in the list, and the messages of that room in the panel that opens from it
- Add the "Article badge" scope to `create-docspace-plugin`
- Add the `ItemBadge` scope: `IItemBadgePlugin`, `IItemBadgeItem` and `IItemBadge` — badges with a
  state on the rooms in the list, beside the portal's own ones, `Actions.updateItemBadgeItems` and
  `PluginActions.updateItemBadgeItems` to redraw them
- Add the "Item badge" scope to `create-docspace-plugin`
- Add the `FilesSelector` scope: `IFilesSelectorPlugin` and `IFilesSelectorItem` — sections of
  the plugin in the window where the user picks a folder to copy files to, with the folders and
  files of an outside service and an optional **New folder** row,
  `Actions.updateFilesSelectorItems` and `PluginActions.updateFilesSelectorItems` to update them
- Add `sections` to `TFilesSelector`: the plugin's own sections in the file selector it opens with
  `Actions.showSelector`, where the user can choose a folder or files of an outside service
- Add the "Files selector" scope to `create-docspace-plugin`
- Add the `DashboardWidget` scope: `IDashboardWidgetPlugin` and `IDashboardWidgetItem` — React
  widgets on the Home page, `Actions.updateDashboardWidgetItems` and
  `PluginActions.updateDashboardWidgetItems` to redraw them
- Add the "Dashboard widget" scope to `create-docspace-plugin`
- Add the `ArticleWidget` scope: `IArticleWidgetPlugin` and `IArticleWidgetItem` — a React
  widget at the top of the sidebar, `Actions.updateArticleWidgetItem` and
  `PluginActions.updateArticleWidgetItem` to redraw it
- Add the "Article widget" scope to `create-docspace-plugin`
- Add the `ProfileTab` scope: `IProfileTabPlugin` and `IProfileTabItem` — React tabs on the
  profile page, `Actions.updateProfileTabItems` and `PluginActions.updateProfileTabItems` to
  redraw them
- Add the `ProfileField` scope: `IProfileFieldPlugin` and `IProfileFieldItem` — React rows in the
  profile card, `Actions.updateProfileFieldItems` and `PluginActions.updateProfileFieldItems` to
  redraw them
- Add the "Profile tab" and "Profile field" scopes to `create-docspace-plugin`
- Add the `InfoPanelWidget` scope: `IInfoPanelWidgetPlugin` and `IInfoPanelWidgetItem` — React
  blocks in the info panel under the title of the selected item, on each of the portal's own tabs
  or only on those listed in `tabs`, `Actions.updateInfoPanelWidgetItems` and
  `PluginActions.updateInfoPanelWidgetItems` to redraw them
- Add the "Info panel widget" scope to `create-docspace-plugin`
- Add `"info_metadata"` to `TInfoPanelTab` — `openInfoPanel` opens the Metadata tab from
  version 4.1
- Add the `SettingsTab` scope: `ISettingsTabPlugin` and `ISettingsTabItem` — React tabs in the
  Customization, Security, Backup, Integration and AI sections of the portal settings, picked
  with `SettingsSection`; `Actions.updateSettingsTabItems` and
  `PluginActions.updateSettingsTabItems` to redraw them
- Add the "Settings tab" scope to `create-docspace-plugin`
- Add the `workspace-app` sample: a sidebar entry with a Home page card and a widget, shown only
  to the people and groups chosen in its settings
- Add `createOn` to the `config.json` written by `build-docspace-plugin`: the build time, shown as
  the Last modified date of a plugin that comes with the portal; an upload replaces it with the
  upload time
- Add `withAIChat` to `TFilesSelector` — the root level lists the AI chat section where the
  portal offers it; without it the section is not listed, as its rooms accept only some file types
- Add `items` to `IArticleNavigationItem` — sub-items one level deep under the entry in the
  sidebar, each with a page of its own, shown only while the item is shown and only in its
  sections
- Add `Actions.showNotificationCard` with `IMessage.notificationCardProps` (`INotificationCard`,
  `INotificationCardButton`), `Actions.closeNotificationCard` with `IMessage.notificationCardId`,
  and `showNotificationCard` and `closeNotificationCard` in `PluginActions` — a card in the corner
  of any page that asks the user for an answer: an incoming call, a request for approval
- Add `contactTypes` (`ContactType`) to `IContextMenuItem` — the item is shown in the context menu of
  the listed people and groups in Contacts; `itemType` in `onGroupClick` can be `member`, `guest`
  or `group`. An item without `contactTypes` stays out of Contacts
- Add `contactTypes` to `IInfoPanelWidgetItem` — the widget is shown under the name of a person or
  a group in Contacts and reads them from `currentContact` (`TCurrentContact`) of
  `usePluginRuntime`

## Changed

- Plugin settings are capped at 4096 characters instead of 255 from version 4.1
- `Actions.navigate` and `PluginActions.navigate` close the sidebar on a phone and replace the
  history entry, instead of adding one, for a path that is already open, from version 4.1
- The type of `itemType` in `onGroupClick` of `IContextMenuItem` also includes `member`, `guest` and
  `group`. Only an item with `contactTypes` gets these values, so the other items work as before, but
  code that repeats the former three values in a type of its own may no longer compile: use
  `GroupItem` instead, which the SDK exports now

## Fixed

- The `build` script of the template and the samples calls `build-docspace-plugin` directly,
  without `npx`: on Windows, `npx` from npm 11.21.3 runs the yarn shim so that it looks for the
  SDK in the wrong folder and the build stops with `Cannot find module ...buildPlugin.js`

## 3.0.0

## Deprecated

- **DEPRECATED** `body` in `IInfoPanelItem` and `IArticleButtonItem`, `settings` in
  `ISettings`, `content` in `IMediaViewer`, `dialogBody` and `dialogFooter` in
  `IModalDialog` — use `component` (`dialogBodyComponent` in `IModalDialog`)
- **DEPRECATED** `onLoad` in `IInfoPanelItem`, `IArticleButtonItem`, `IMediaViewer`,
  `ISettings`, `IModalDialog` — load data with `useEffect` in the component
- **DEPRECATED** the whole `UsersType` enum — use `UserRole`, whose members carry the
  names the portal uses: `docSpaceAdmin` is `fullAdmin`, `collaborator` is `user`, and
  the old `user` (the guest type) is `guest`. The values differ as well, so the enums
  are not interchangeable; the portal matches a role against the old value too, which
  is what keeps a plugin built against an earlier SDK showing for the right people

## Added

- Add `@onlyoffice/docspace-plugin-sdk/react` subpath — modules `api`, `actions`,
  `settings`, `runtime`, `hooks`
- Add hooks `useCurrentFile`, `useCurrentUser`, `usePluginActions`, `usePluginAPI`,
  `usePluginSettings`, `usePluginRuntime` and the `withPluginRuntime` HOC
- Add `component` prop to `IInfoPanelItem`, `IArticleButtonItem`, `IMediaViewer`,
  `ISettings` and `dialogBodyComponent` to `IModalDialog`
- Add `IArticleNavigationPlugin`, `IArticleNavigationItem`, `Section` enum
- Add `PluginAPIClient` — `request` plus `get`, `post`, `put`, `patch`, `delete`, body
  on `delete`, `headers` and `AbortSignal` options, the portal's `response` wrapper
  unwrapped (`{ total, items }` for lists), `..` and absolute paths refused
- Add `PluginApiError` and the `isPluginApiError` guard — `status`, portal message,
  failed `request`, error body in `details`
- Add `PluginActions`, returned by `usePluginActions` — the `IMessage` actions as
  methods: toasts, modals, selectors, the create dialog, navigation, the info panel, the
  media viewer, the floating operations button and the `update*Items` family
- Add `Actions.updateArticleButtonItems` and `Actions.updateArticleNavigationItems`
- Export `FilterType` from the package root. `IFilesSelector.filterParam` is typed with it, but
  the enum was reachable only through a deep import into `dist/`, which keeps working
- Add the `UserRole` enum: `owner`, `fullAdmin`, `roomAdmin`, `user`, `guest`. Item
  fields widen to `(UserRole | UsersType)[]`, so existing plugin sources still compile
- Add `@types/react` to `dependencies`: the declarations reference React types
- Add `runtime: "module"` support in `build-docspace-plugin`, written to `config.json`
- Add `react >=19.0.0` as an optional peer dependency
- Docs: separate React API section
- Sample: `samples/article-navigation` on Vite + React 19 and `@onlyoffice/apps-ui-kit`

## Changed

- Raise `minDocSpaceVersion` to 4.0.0 — plugins built with this SDK need the module
  runtime and the React entry the portal supplies from 4.0.0 on
- Rename DocSpace to ONLYOFFICE Apps throughout the documentation, JSDoc and CLI
  output. Package names, import specifiers, the `create-docspace-plugin` and
  `build-docspace-plugin` commands, the `minDocSpaceVersion` key written into a plugin's
  `config.json` and the `"DocSpaceAdmin"` user type value are unchanged
- Template: Vite 8 + `@vitejs/plugin-react` instead of Webpack 5 + ts-loader, CSS
  output renamed to `plugin.css`
- Template: TypeScript 5.6, target `ES2017`, `moduleResolution: bundler`,
  `jsx: react-jsx`, prettier 3.x
- Template: `react` and `react-dom ^19` added as dependencies; react, react-dom, the
  SDK React subpath and `@onlyoffice/apps-ui-kit` marked `external` — the SDK root stays
  bundled
- Template: `"runtime": "module"` added to `package.json`, `window.Plugins`
  registration dropped from `src/index.ts`
- Packaging: `.npmignore` denylist replaced with a `files` allowlist — `dist`, `npx`,
  `template`

## 2.1.1

## Added

- Add markdown documentation generation with TypeDoc
- Add LLM instructions for ONLYOFFICE Apps Plugin SDK development

## 2.1.0

## Changed

- Remove type: "module" from package.json
- Update webpack config in template (add "..." to minimizer array to save default
  minimizers)
- Convert const enums to regular enums
- Add Promise<void> return type to plugin methods 'onClick' (IFileItem, IInfoPanelItem,
  IMainButtonItem, IProfileMenuItem)
- onLoad prop optional in IInfoPanelItem
- Update template
- onClick prop optional in IContextMenuItem
- Switch from yarn to npm in npx create-docspace-plugin
- **DEPRECATED** onClick in IContextMenuItem now deprecated in favor of onItemClick
- **DEPRECATED** onClick in IMainButtonItem now deprecated in favor of onItemClick

## Added

- Add `onItemClick` callback to IContextMenuItem to support both string and number
  identifiers
- Add `onItemClick` callback to IMainButtonItem to support both string and number
  identifiers
- Add PluginLocale enum to Plugins enums
- Add language, setLanguage, getLanguage prop to IPlugin
- Add isHeaderVisible prop to IInfoPanelItem
- Add Support CSS files
- Add prop className to components (IBox, IButton, ICheckbox, IComboBox, IFrame, IImage,
  IInput, ILabel, ISkeleton, IText, ITextArea, IToggleButton)
- Add prop id to component IBox
- Add onGroupClick, isGroupAction props to IContextMenuItem
- Add items prop to IContextMenuItem
- Add selector components (Base, Files, Groups, People, Room), enums (SelectorType,
  RoomSearchArea, RoomsType) and actions (showSelector, updateSelector, closeSelector)
- Add floating operations button component with progress tracking functionality and
  actions (addFloatingOperationsButton, updateFloatingOperationsButton,
  removeFloatingOperationsButton)
- Add IPostMessagePlugin, IPostMessageCallbackMessage util
- Add actions navigate, openInfoPanel
- Add IArticleButtonPlugin, IArticleButtonItem
- Add IconButton component
- Add ILink component
- Add IMediaViewer component, actions (showMediaViewer, updateMediaViewer,
  closeMediaViewer)
- Add placement prop to IContextMenuItem
- Add `itemId` prop to IContextMenuItem

## Fixed

- Fix onClick id type in IMainButtonItem, IContextMenuItem

## 2.0.0

## Changed

- Separate security for file in another enum FilesSecurity

## Added

- Add fileSecurity, security props to IFileItem
- Add withoutBodyPadding and withoutHeaderMargin properties to IModalDialog
- Add updateCreateDialogModal action
- Add isAutoFocusOnError, errorText, onError, onChange, isCloseAfterCreate,
  isCreateDisabled properties to ICreateDialog
- Add itemSecurity to IContextMenuItem

## 1.1.1

## Added

- Update security for file

## 1.1.0

## Added

- Add typedoc

## Fixed

- change ITextArea prop 'heightTextArea' for string or number
- fix npx template with double setAdminPluginSettings

## 1.0.0

## Added

- csp settings
- room and folder security
- source code documentation
- update template creation

## Fixed

- fix template name validation

## 0.0.2

## Added

- ContextMenuItem: add new param for loading state in row

## Changed

- FileItem: Separate file icon to file Row Icon and file Tile Icon
- Samples: update for new version, fix bugs
- Template: change regex for plugin name. Now accept only lower case name

## 0.0.1

## Added

- first release
