// @ts-check

/**
 * Section configuration for index page generation.
 *
 * @typedef {Object} Section
 * @property {string} docsDir - Path inside docs/ (output)
 * @property {string} title - Section title (H1 of the index page)
 * @property {string} description - Intro paragraph of the index page
 * @property {string} usage - "When to use" paragraph of the index page
 * @property {string} tableCaption - Line rendered right before the overview table
 * @property {string} [tableHeaderName] - First column header (defaults to "Interface")
 * @property {string} [tableExtraColumn] - Header of an optional extra column
 * @property {Record<string, string>} [tableExtraValues] - Extra column values keyed by file name
 */

/** @type {Section[]} */
export const SECTIONS = [
  {
    docsDir: "interfaces/components",
    title: "Components",
    description:
      "UI components for building plugin interfaces. " +
      "Compose them with `IModalDialog`, `IBox`, or other layout containers; overlays such as dialogs, toasts " +
      "and selectors are displayed by returning an `IMessage` with the matching " +
      "[Actions](../../enums/Actions.md) value from an event handler.",
    usage: "",
    tableCaption: "The following components are available:"
  },
  {
    docsDir: "interfaces/items",
    title: "Items",
    description:
      "Plugin items that extend specific ONLYOFFICE Apps UI locations or react to portal events.",
    usage:
      "Choose the item interface that matches the ONLYOFFICE Apps UI area you want to extend with your plugin action. " +
      "Items are registered through the matching [plugin type interface](../plugins/index.md). " +
      "For example, a context menu plugin stores its `IContextMenuItem` objects in a `Map` " +
      "and returns them from the `getContextMenuItems()` method.",
    tableCaption: "Each plugin type has specific items described in this section:"
  },
  {
    docsDir: "interfaces/plugins",
    title: "Plugins",
    description:
      "Core plugin interfaces that define the contract for each plugin type supported by ONLYOFFICE Apps. " +
      "Every plugin must implement `IPlugin` plus one or more type-specific interfaces.",
    usage:
      "Implement the interface that matches the ONLYOFFICE Apps UI area you want to extend. " +
      "Most plugin types register their UI entries as [items](../items/index.md) kept in a `Map`.",
    tableCaption: "Available plugin type interfaces:"
  },
  {
    docsDir: "interfaces/settings",
    title: "Settings",
    description:
      "Interfaces for the settings block that the administrator or the owner opens in the side panel of the plugin.",
    usage:
      "Implement [`ISettingsPlugin`](../plugins/ISettingsPlugin.md) and describe the block with `ISettings`. " +
      "To add a tab to a section of the portal settings, use " +
      "[`ISettingsTabItem`](../items/ISettingsTabItem.md) instead.",
    tableCaption: "Settings interfaces:"
  },
  {
    docsDir: "react",
    title: "React",
    description:
      "Hooks and runtime types for plugin UI written as React components. " +
      "A component is handed to ONLYOFFICE Apps through the `component` prop of an " +
      "[item](../interfaces/items/index.md) or the " +
      "[settings block](../interfaces/settings/ISettings.md), or `dialogBodyComponent` of a " +
      "[modal dialog](../interfaces/components/IModalDialog.md), and reads the portal " +
      "selection, user, API and actions through these hooks.",
    usage:
      "Import from the `@onlyoffice/docspace-plugin-sdk/react` subpath, and keep `react` and " +
      "both SDK entry points external in the plugin bundle — ONLYOFFICE Apps supplies its own copies, " +
      "and a second React instance breaks every hook.",
    tableCaption: "The React API is split across these pages:",
    tableHeaderName: "Page"
  },
  {
    docsDir: "enums",
    title: "Enums",
    description:
      "Enumerations of the SDK-wide constants.",
    usage:
      "Import and use these typed constants in place of raw strings throughout your plugin.",
    tableCaption: "Available enumerations:",
    tableHeaderName: "Enum"
  }
];
