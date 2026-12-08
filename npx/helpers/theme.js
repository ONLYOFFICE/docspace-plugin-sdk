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

const IThemePlugin = "IThemePlugin";
const IThemeItem = "IThemeItem";

const themeItems = `
  themeItems: Map<string, IThemeItem> = new Map();`;

const addThemeItem = `
  addThemeItem = (item: IThemeItem): void => {
    this.themeItems.set(item.key, item);
  };`;

const getThemeItems = `
  getThemeItems = (): Map<string, IThemeItem> => {
    return this.themeItems;
  };`;

export const getThemeTemp = (withTheme) => {
  if (!withTheme)
    return {
      IThemePlugin,
      IThemeItem,

      themeVars: "",
      themeMeth: "",
    };

  const themeVars = `
  ${themeItems}`;

  const themeMeth = `
        ${addThemeItem}
        ${getThemeItems}`;

  return {
    IThemePlugin,
    IThemeItem,
    themeVars,
    themeMeth,
  };
};
