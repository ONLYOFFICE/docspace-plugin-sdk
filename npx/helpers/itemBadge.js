/*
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
*/

const IItemBadgePlugin = "IItemBadgePlugin";
const IItemBadgeItem = "IItemBadgeItem";

const itemBadgeItems = `
  itemBadgeItems: Map<string, IItemBadgeItem> = new Map();`;

const addItemBadgeItem = `
  addItemBadgeItem = (item: IItemBadgeItem): void => {
    this.itemBadgeItems.set(item.key, item);
  };`;

const getItemBadgeItems = `
  getItemBadgeItems = (): Map<string, IItemBadgeItem> => {
    return this.itemBadgeItems;
  };`;

const updateItemBadgeItem = `
  updateItemBadgeItem = (item: IItemBadgeItem): void => {
    this.itemBadgeItems.set(item.key, item);
  };`;

export const getItemBadgeTemp = (withItemBadge) => {
  if (!withItemBadge)
    return {
      IItemBadgePlugin,
      IItemBadgeItem,

      itemBadgeVars: "",
      itemBadgeMeth: "",
    };

  let itemBadgeVars = "";
  let itemBadgeMeth = "";

  itemBadgeVars = `
  ${itemBadgeItems}`;

  itemBadgeMeth = `
        ${addItemBadgeItem}
        ${getItemBadgeItems}
        ${updateItemBadgeItem}`;

  return {
    IItemBadgePlugin,
    IItemBadgeItem,
    itemBadgeVars,
    itemBadgeMeth,
  };
};
