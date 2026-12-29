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

import { IArticleBadgeItem } from "../items/IArticleBadgeItem";

/**
 * Describes a plugin that adds its messages to the badges of the portal's sections in the sidebar.
 * After changing an item through `updateArticleBadgeItem`, return an
 * [`IMessage`](../utils.md#imessage) with
 * [`Actions.updateArticleBadgeItems`](../../enums/Actions.md#updatearticlebadgeitems) to redraw the badges.
 *
 * Available from version 4.1. Earlier versions ignore the scope.
 *
 * @example
 *
 * The plugin class implements `IArticleBadgePlugin` and registers the messages of the Rooms section
 * in the constructor. ONLYOFFICE Apps calls `getArticleBadgeItems` to add their number to the badge of the section.
 *
 * ```typescript
 * import {
 *   type IArticleBadgeItem,
 *   type IArticleBadgePlugin,
 * } from "@onlyoffice/docspace-plugin-sdk";
 *
 * class Plugin implements IArticleBadgePlugin {
 *   articleBadgeItems: Map<string, IArticleBadgeItem> = new Map();
 *
 *   constructor() {
 *     this.addArticleBadgeItem({
 *       key: "my-plugin-approvals",
 *       section: "rooms",
 *       label: "Approvals",
 *       count: 2,
 *       notifications: {
 *         onLoad: async () => ({ notifications: await loadApprovals() })
 *       }
 *     });
 *   }
 *
 *   addArticleBadgeItem = (item: IArticleBadgeItem): void => {
 *     this.articleBadgeItems.set(item.key, item);
 *   };
 *
 *   getArticleBadgeItems = (): Map<string, IArticleBadgeItem> => {
 *     return this.articleBadgeItems;
 *   };
 *
 *   updateArticleBadgeItem = (item: IArticleBadgeItem): void => {
 *     this.articleBadgeItems.set(item.key, item);
 *   };
 * }
 * ```
 */
export interface IArticleBadgePlugin {
  /** The items, keyed by their `key`. */
  articleBadgeItems: Map<string, IArticleBadgeItem>;

  /**
   * Add an item to the plugin's collection.
   * @param item - The item to add
   */
  addArticleBadgeItem(item: IArticleBadgeItem): void;

  /**
   * Get all the items provided by the plugin.
   * @returns A Map containing all registered items
   */
  getArticleBadgeItems(): Map<string, IArticleBadgeItem>;

  /**
   * Update an existing item in the plugin's collection.
   * @param item - The item to update
   */
  updateArticleBadgeItem(item: IArticleBadgeItem): void;
}
