/**
 * (c) Copyright Ascensio System SIA 2026
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * @license
 */

import { IThemeItem } from "../items/IThemeItem";

/**
 * Describes a plugin that adds interface themes to the portal. Each theme appears as a card next to
 * the light and dark themes on the Interface theme tab of the profile. The themes of a plugin
 * installed for the whole portal also appear as preview tabs in Customization, Appearance.
 *
 * The portal reads the themes after `onLoadCallback`, after the stored settings reach
 * [`setAdminPluginSettingsValue`](ISettingsPlugin.md#setadminpluginsettingsvalue), after
 * [`save`](../../react/settings.md#save) in the React settings client and on every
 * [`Actions.updateStatus`](../../enums/Actions.md#updatestatus), so a palette may be built from the
 * plugin's settings. A save through `Actions.saveSettings` is not among them: return
 * `Actions.updateStatus` with it, and whenever else a theme changes.
 *
 * Available from version 4.1. Earlier versions ignore the scope.
 *
 * @example
 *
 * The plugin class implements `IThemePlugin` and registers a "Nord" theme in the constructor.
 * ONLYOFFICE Apps calls `getThemeItems` to show the theme next to the light and dark ones.
 *
 * ```typescript
 * import {
 *   type IThemeItem,
 *   type IThemePlugin,
 *   ThemeBase,
 * } from "@onlyoffice/docspace-plugin-sdk";
 *
 * class Plugin implements IThemePlugin {
 *   themeItems: Map<string, IThemeItem> = new Map();
 *
 *   constructor() {
 *     this.addThemeItem({
 *       key: "nord",
 *       label: "Nord",
 *       base: ThemeBase.dark,
 *       palette: {
 *         background: "#2e3440",
 *         sidebar: "#282d38",
 *         hover: "#3b4252",
 *         text: "#eceff4"
 *       }
 *     });
 *   }
 *
 *   addThemeItem = (item: IThemeItem): void => {
 *     this.themeItems.set(item.key, item);
 *   };
 *
 *   getThemeItems = (): Map<string, IThemeItem> => {
 *     return this.themeItems;
 *   };
 * }
 * ```
 */
export interface IThemePlugin {
  /** The themes, keyed by their `key`. */
  themeItems: Map<string, IThemeItem>;

  /**
   * Add a theme to the plugin's collection.
   * @param item - The theme to add
   */
  addThemeItem(item: IThemeItem): void;

  /**
   * Get all the themes provided by the plugin.
   * @returns A Map containing all registered themes
   */
  getThemeItems(): Map<string, IThemeItem>;
}
