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

const IFilesSelectorPlugin = "IFilesSelectorPlugin";
const IFilesSelectorItem = "IFilesSelectorItem";

const filesSelectorItems = `
  filesSelectorItems: Map<string, IFilesSelectorItem> = new Map();`;

const addFilesSelectorItem = `
  addFilesSelectorItem = (item: IFilesSelectorItem): void => {
    this.filesSelectorItems.set(item.key, item);
  };`;

const getFilesSelectorItems = `
  getFilesSelectorItems = (): Map<string, IFilesSelectorItem> => {
    return this.filesSelectorItems;
  };`;

const updateFilesSelectorItem = `
  updateFilesSelectorItem = (item: IFilesSelectorItem): void => {
    this.filesSelectorItems.set(item.key, item);
  };`;

export const getFilesSelectorTemp = (withFilesSelector) => {
  if (!withFilesSelector)
    return {
      IFilesSelectorPlugin,
      IFilesSelectorItem,

      filesSelectorVars: "",
      filesSelectorMeth: "",
    };

  let filesSelectorVars = "";
  let filesSelectorMeth = "";

  filesSelectorVars = `
  ${filesSelectorItems}`;

  filesSelectorMeth = `
        ${addFilesSelectorItem}
        ${getFilesSelectorItems}
        ${updateFilesSelectorItem}`;

  return {
    IFilesSelectorPlugin,
    IFilesSelectorItem,
    filesSelectorVars,
    filesSelectorMeth,
  };
};
