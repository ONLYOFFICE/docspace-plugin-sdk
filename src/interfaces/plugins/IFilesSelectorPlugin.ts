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

import { IFilesSelectorItem } from "../items/IFilesSelectorItem";

/**
 * Describes a plugin that adds its sections to the window where the user picks a folder to copy files to.
 * After changing an item through `updateFilesSelectorItem`, return an
 * [`IMessage`](../utils.md#imessage) with
 * [`Actions.updateFilesSelectorItems`](../../enums/Actions.md#updatefilesselectoritems) to update the sections.
 *
 * Available from version 4.1. Earlier versions ignore the scope.
 *
 * @example
 *
 * The plugin class implements `IFilesSelectorPlugin` and registers a "CRM" section in the constructor.
 * ONLYOFFICE Apps calls `getFilesSelectorItems` to add the section to the window.
 *
 * ```typescript
 * import {
 *   type IFilesSelectorItem,
 *   type IFilesSelectorPlugin,
 *   Actions,
 *   ToastType,
 * } from "@onlyoffice/docspace-plugin-sdk";
 *
 * class Plugin implements IFilesSelectorPlugin {
 *   filesSelectorItems: Map<string, IFilesSelectorItem> = new Map();
 *
 *   constructor() {
 *     this.addFilesSelectorItem({
 *       key: "my-plugin-crm",
 *       label: "CRM",
 *       icon: "crm.svg",
 *       getItems: async ({ folderId }) => ({
 *         items: await loadDeals(folderId),
 *         hasNextPage: false,
 *         isSubmitDisabled: folderId === undefined
 *       }),
 *       onCopy: async ({ items, folderId, folderTitle }) => {
 *         await copyToDeal(items, folderId);
 *
 *         return {
 *           actions: [Actions.showToast],
 *           toastProps: [{ type: ToastType.success, title: `Copied to ${folderTitle}` }]
 *         };
 *       }
 *     });
 *   }
 *
 *   addFilesSelectorItem = (item: IFilesSelectorItem): void => {
 *     this.filesSelectorItems.set(item.key, item);
 *   };
 *
 *   getFilesSelectorItems = (): Map<string, IFilesSelectorItem> => {
 *     return this.filesSelectorItems;
 *   };
 *
 *   updateFilesSelectorItem = (item: IFilesSelectorItem): void => {
 *     this.filesSelectorItems.set(item.key, item);
 *   };
 * }
 * ```
 */
export interface IFilesSelectorPlugin {
  /** The items, keyed by their `key`. */
  filesSelectorItems: Map<string, IFilesSelectorItem>;

  /**
   * Add an item to the plugin's collection.
   * @param item - The item to add
   */
  addFilesSelectorItem(item: IFilesSelectorItem): void;

  /**
   * Get all the items provided by the plugin.
   * @returns A Map containing all registered items
   */
  getFilesSelectorItems(): Map<string, IFilesSelectorItem>;

  /**
   * Update an existing item in the plugin's collection.
   * @param item - The item to update
   */
  updateFilesSelectorItem(item: IFilesSelectorItem): void;
}
