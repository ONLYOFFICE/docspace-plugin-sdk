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

const IArticleBadgePlugin = "IArticleBadgePlugin";
const IArticleBadgeItem = "IArticleBadgeItem";

const articleBadgeItems = `
  articleBadgeItems: Map<string, IArticleBadgeItem> = new Map();`;

const addArticleBadgeItem = `
  addArticleBadgeItem = (item: IArticleBadgeItem): void => {
    this.articleBadgeItems.set(item.key, item);
  };`;

const getArticleBadgeItems = `
  getArticleBadgeItems = (): Map<string, IArticleBadgeItem> => {
    return this.articleBadgeItems;
  };`;

const updateArticleBadgeItem = `
  updateArticleBadgeItem = (item: IArticleBadgeItem): void => {
    this.articleBadgeItems.set(item.key, item);
  };`;

export const getArticleBadgeTemp = (withArticleBadge) => {
  if (!withArticleBadge)
    return {
      IArticleBadgePlugin,
      IArticleBadgeItem,

      articleBadgeVars: "",
      articleBadgeMeth: "",
    };

  let articleBadgeVars = "";
  let articleBadgeMeth = "";

  articleBadgeVars = `
  ${articleBadgeItems}`;

  articleBadgeMeth = `
        ${addArticleBadgeItem}
        ${getArticleBadgeItems}
        ${updateArticleBadgeItem}`;

  return {
    IArticleBadgePlugin,
    IArticleBadgeItem,
    articleBadgeVars,
    articleBadgeMeth,
  };
};
