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

import { IInfoPanelWidgetItem } from "../items/IInfoPanelWidgetItem";

/**
 * Describes a plugin that adds widgets to the info panel, under the title of the selected item.
 * After changing a widget through `updateInfoPanelWidgetItem`, return an
 * [`IMessage`](../utils.md#imessage) with
 * [`Actions.updateInfoPanelWidgetItems`](../../enums/Actions.md#updateinfopanelwidgetitems) to redraw the panel.
 *
 * Available from version 4.1. Earlier versions ignore the scope.
 *
 * @example
 *
 * The plugin class implements `IInfoPanelWidgetPlugin` and registers a widget for rooms in the constructor.
 * ONLYOFFICE Apps calls `getInfoPanelWidgetItems` to add the widget to the info panel.
 * The component of the widget is shown in the [`IInfoPanelWidgetItem`](../items/IInfoPanelWidgetItem.md) example.
 *
 * ```typescript
 * import {
 *   type IInfoPanelWidgetItem,
 *   type IInfoPanelWidgetPlugin,
 *   FilesType,
 * } from "@onlyoffice/docspace-plugin-sdk";
 * import { MeetingNow } from "./MeetingNow";
 *
 * class Plugin implements IInfoPanelWidgetPlugin {
 *   infoPanelWidgetItems: Map<string, IInfoPanelWidgetItem> = new Map();
 *
 *   constructor() {
 *     this.addInfoPanelWidgetItem({
 *       key: "meeting-now",
 *       component: MeetingNow,
 *       filesType: [FilesType.room]
 *     });
 *   }
 *
 *   addInfoPanelWidgetItem = (item: IInfoPanelWidgetItem): void => {
 *     this.infoPanelWidgetItems.set(item.key, item);
 *   };
 *
 *   getInfoPanelWidgetItems = (): Map<string, IInfoPanelWidgetItem> => {
 *     return this.infoPanelWidgetItems;
 *   };
 *
 *   updateInfoPanelWidgetItem = (item: IInfoPanelWidgetItem): void => {
 *     this.infoPanelWidgetItems.set(item.key, item);
 *   };
 * }
 * ```
 */
export interface IInfoPanelWidgetPlugin {
  /** The widgets, keyed by their `key`. */
  infoPanelWidgetItems: Map<string, IInfoPanelWidgetItem>;

  /**
   * Add a widget to the plugin's collection.
   * @param item - The widget to add
   */
  addInfoPanelWidgetItem(item: IInfoPanelWidgetItem): void;

  /**
   * Get all the widgets provided by the plugin.
   * @returns A Map containing all registered widgets
   */
  getInfoPanelWidgetItems(): Map<string, IInfoPanelWidgetItem>;

  /**
   * Update an existing widget in the plugin's collection.
   * @param item - The widget to update
   */
  updateInfoPanelWidgetItem(item: IInfoPanelWidgetItem): void;
}
