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

import { IItemBadgeItem } from "../items/IItemBadgeItem";

/**
 * Describes a plugin that puts its badges on the rooms in the list.
 * After changing an item through `updateItemBadgeItem`, return an
 * [`IMessage`](../utils.md#imessage) with
 * [`Actions.updateItemBadgeItems`](../../enums/Actions.md#updateitembadgeitems) to redraw the badges.
 */
export interface IItemBadgePlugin {
  /** The items, keyed by their `key`. */
  itemBadgeItems: Map<string, IItemBadgeItem>;

  /**
   * Add an item to the plugin's collection.
   * @param item - The item to add
   */
  addItemBadgeItem(item: IItemBadgeItem): void;

  /**
   * Get all the items provided by the plugin.
   * @returns A Map containing all registered items
   */
  getItemBadgeItems(): Map<string, IItemBadgeItem>;

  /**
   * Update an existing item in the plugin's collection.
   * @param item - The item to update
   */
  updateItemBadgeItem(item: IItemBadgeItem): void;
}
