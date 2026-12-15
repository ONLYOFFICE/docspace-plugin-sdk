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

const IInfoPanelWidgetPlugin = "IInfoPanelWidgetPlugin";
const IInfoPanelWidgetItem = "IInfoPanelWidgetItem";

const infoPanelWidgetItems = `
  infoPanelWidgetItems: Map<string, IInfoPanelWidgetItem> = new Map();`;

const addInfoPanelWidgetItem = `
  addInfoPanelWidgetItem = (item: IInfoPanelWidgetItem): void => {
    this.infoPanelWidgetItems.set(item.key, item);
  };`;

const getInfoPanelWidgetItems = `
  getInfoPanelWidgetItems = (): Map<string, IInfoPanelWidgetItem> => {
    return this.infoPanelWidgetItems;
  };`;

const updateInfoPanelWidgetItem = `
  updateInfoPanelWidgetItem = (item: IInfoPanelWidgetItem): void => {
    this.infoPanelWidgetItems.set(item.key, item);
  };`;

export const getInfoPanelWidgetTemp = (withInfoPanelWidget) => {
  if (!withInfoPanelWidget)
    return {
      IInfoPanelWidgetPlugin,
      IInfoPanelWidgetItem,

      infoPanelWidgetVars: "",
      infoPanelWidgetMeth: "",
    };

  let infoPanelWidgetVars = "";
  let infoPanelWidgetMeth = "";

  infoPanelWidgetVars = `
  ${infoPanelWidgetItems}`;

  infoPanelWidgetMeth = `
        ${addInfoPanelWidgetItem}
        ${getInfoPanelWidgetItems}
        ${updateInfoPanelWidgetItem}`;

  return {
    IInfoPanelWidgetPlugin,
    IInfoPanelWidgetItem,
    infoPanelWidgetVars,
    infoPanelWidgetMeth,
  };
};
