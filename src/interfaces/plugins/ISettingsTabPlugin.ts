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

import { ISettingsTabItem } from "../items/ISettingsTabItem";

/**
 * Describes a plugin that adds tabs to the sections of the portal settings.
 * After changing a tab through `updateSettingsTabItem`, return an
 * [`IMessage`](../utils.md#imessage) with
 * [`Actions.updateSettingsTabItems`](../../enums/Actions.md#updatesettingstabitems) to redraw the section.
 *
 * Available from version 4.1. Earlier versions ignore the scope.
 *
 * @example
 *
 * The plugin class implements `ISettingsTabPlugin` and registers a "DLP" tab of the Security section
 * in the constructor. ONLYOFFICE Apps calls `getSettingsTabItems` to add the tab to the section.
 * The component of the tab is shown in the [`ISettingsTabItem`](../items/ISettingsTabItem.md) example.
 *
 * ```typescript
 * import {
 *   type ISettingsTabItem,
 *   type ISettingsTabPlugin,
 *   SettingsSection,
 * } from "@onlyoffice/docspace-plugin-sdk";
 * import { DlpRules } from "./DlpRules";
 *
 * class Plugin implements ISettingsTabPlugin {
 *   settingsTabItems: Map<string, ISettingsTabItem> = new Map();
 *
 *   constructor() {
 *     this.addSettingsTabItem({
 *       key: "dlp-rules",
 *       label: "DLP",
 *       section: SettingsSection.Security,
 *       component: DlpRules
 *     });
 *   }
 *
 *   addSettingsTabItem = (item: ISettingsTabItem): void => {
 *     this.settingsTabItems.set(item.key, item);
 *   };
 *
 *   getSettingsTabItems = (): Map<string, ISettingsTabItem> => {
 *     return this.settingsTabItems;
 *   };
 *
 *   updateSettingsTabItem = (item: ISettingsTabItem): void => {
 *     this.settingsTabItems.set(item.key, item);
 *   };
 * }
 * ```
 */
export interface ISettingsTabPlugin {
  /** The tabs, keyed by their `key`. */
  settingsTabItems: Map<string, ISettingsTabItem>;

  /**
   * Add a tab to the plugin's collection.
   * @param item - The tab to add
   */
  addSettingsTabItem(item: ISettingsTabItem): void;

  /**
   * Get all the tabs provided by the plugin.
   * @returns A Map containing all registered tabs
   */
  getSettingsTabItems(): Map<string, ISettingsTabItem>;

  /**
   * Update an existing tab in the plugin's collection.
   * @param item - The tab to update
   */
  updateSettingsTabItem(item: ISettingsTabItem): void;
}
