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

import * as fs from "fs";
import {
  IPlugin,
  // ISeparatorItem,
  PluginStatus,
  getStatus,
  onLoadCallback,
  setOnLoadCallback,
  status,
  updateStatus,
} from "./constants.js";
import { getApiTemp } from "./helpers/api.js";
import { getSettingsTemp } from "./helpers/settings.js";
import { getContextMenuTemp } from "./helpers/contextMenu.js";
import { getInfoPanelTemp } from "./helpers/infoPanel.js";
import { getMainButtonTemp } from "./helpers/mainButton.js";
import { getProfileMenuTemp } from "./helpers/profileMenu.js";
import { getEventListenerTemp } from "./helpers/eventListeners.js";
import { getFileTemp } from "./helpers/file.js";
import { getPostMessageTemp } from "./helpers/postMessage.js";
import { getArticleTemp } from "./helpers/articleSlot.js";
import { getArticleNavigationTemp } from "./helpers/articleNavigation.js";
import { getDashboardWidgetTemp } from "./helpers/dashboardWidget.js";
import { getArticleWidgetTemp } from "./helpers/articleWidget.js";
import { getProfileTabTemp } from "./helpers/profileTab.js";
import { getProfileFieldTemp } from "./helpers/profileField.js";
import { getInfoPanelWidgetTemp } from "./helpers/infoPanelWidget.js";
import { getThemeTemp } from "./helpers/theme.js";
import { getSettingsTabTemp } from "./helpers/settingsTab.js";
import { getArticleBadgeTemp } from "./helpers/articleBadge.js";
import { getItemBadgeTemp } from "./helpers/itemBadge.js";
import { getFilesSelectorTemp } from "./helpers/filesSelector.js";

const CURR_DIR = process.cwd();

function createTemplate(
  template,
  name,
  pluginName,
  version,
  author,
  logo,
  description,
  license,
  homepage,
  scopes
) {
  const copyActions = [];

  const copyTemplate = async (templatePath, newProjectPath) => {
    const filesToCreate = fs.readdirSync(templatePath);

    filesToCreate.forEach((file) => {
      const origFilePath = `${templatePath}/${file}`;

      // get stats about the current file
      const stats = fs.statSync(origFilePath);

      if (stats.isFile()) {
        copyActions.push(copyFile(file, origFilePath, newProjectPath));
      } else if (stats.isDirectory()) {
        fs.mkdirSync(`${CURR_DIR}/${newProjectPath}/${file}`);

        // recursive call
        copyTemplate(`${templatePath}/${file}`, `${newProjectPath}/${file}`);
      }
    });
  };

  const copyFile = async (file, origFilePath, newProjectPath) => {
    const contents = fs.readFileSync(origFilePath, "utf8");

    const writePath = `${CURR_DIR}/${newProjectPath}/${file}`;

    switch (file) {
      case "package.json":
        const newJson = JSON.parse(contents);

        newJson.name = name;
        newJson.nameLocale = {};
        newJson.version = version || "";
        newJson.scopes = scopes || [];
        newJson.author = author || "";
        newJson.description = description || "";
        newJson.descriptionLocale = {};
        newJson.pluginName = pluginName || "";
        newJson.license = license || "";
        newJson.logo = logo || "";
        newJson.homepage = homepage || "";

        fs.writeFileSync(writePath, JSON.stringify(newJson, null, 2), "utf8");

        break;
      case "index.ts":
        let template = `
import {pluginsImpIns} from '@onlyoffice/docspace-plugin-sdk'

class NameIns implements PluginsIns {
  contentIns
}

const plugin = new NameIns();

export default plugin;
`;

        let pluginsImpIns = `${IPlugin}, ${PluginStatus}`;
        let pluginsIns = `${IPlugin}`;

        const withApi = scopes.includes("API");
        const withSettings = scopes.includes("Settings");
        const withContextMenu = scopes.includes("ContextMenu");
        const withInfoPanel = scopes.includes("InfoPanel");
        const withMainButton = scopes.includes("MainButton");
        const withProfileMenu = scopes.includes("ProfileMenu");
        const withEventListener = scopes.includes("EventListener");
        const withFile = scopes.includes("File");
        const withPostMessage = scopes.includes("PostMessage");
        const withArticle = scopes.includes("ArticleButton");
        const withArticleNavigation = scopes.includes("ArticleNavigation");
        const withDashboardWidget = scopes.includes("DashboardWidget");
        const withArticleWidget = scopes.includes("ArticleWidget");
        const withProfileTab = scopes.includes("ProfileTab");
        const withProfileField = scopes.includes("ProfileField");
        const withInfoPanelWidget = scopes.includes("InfoPanelWidget");
        const withTheme = scopes.includes("Theme");
        const withSettingsTab = scopes.includes("SettingsTab");
        const withArticleBadge = scopes.includes("ArticleBadge");
        const withItemBadge = scopes.includes("ItemBadge");
        const withFilesSelector = scopes.includes("FilesSelector");

        const { apiVars, apiMeth, IApiPlugin } = getApiTemp(withApi);
        const { settingsVars, settingsMeth, ISettingsPlugin, ISettings } =
          getSettingsTemp(withSettings);
        const {
          IContextMenuPlugin,
          IContextMenuItem,
          contextMenuVars,
          contextMenuMeth,
        } = getContextMenuTemp(withContextMenu);
        const {
          IInfoPanelPlugin,
          IInfoPanelItem,
          infoPanelVars,
          infoPanelMeth,
        } = getInfoPanelTemp(withInfoPanel);
        const {
          IMainButtonPlugin,
          IMainButtonItem,
          mainButtonVars,
          mainButtonMeth,
        } = getMainButtonTemp(withMainButton);
        const {
          IProfileMenuPlugin,
          IProfileMenuItem,
          profileMenuVars,
          profileMenuMeth,
        } = getProfileMenuTemp(withProfileMenu);
        const {
          IEventListenerPlugin,
          IEventListenerItem,
          eventListenerVars,
          eventListenerMeth,
        } = getEventListenerTemp(withEventListener);
        const { IFilePlugin, IFileItem, fileVars, fileMeth } =
          getFileTemp(withFile);
        const {
          IPostMessagePlugin,
          IPostMessageCallbackMessage,
          postMessageVars,
          postMessageMeth,
        } = getPostMessageTemp(withPostMessage);
        const {
          IArticleButtonPlugin,
          IArticleButtonItem,
          articleButtonVars,
          articleButtonMeth,
        } = getArticleTemp(withArticle);
        const {
          IArticleNavigationPlugin,
          IArticleNavigationItem,
          articleNavigationVars,
          articleNavigationMeth,
        } = getArticleNavigationTemp(withArticleNavigation);
        const {
          IDashboardWidgetPlugin,
          IDashboardWidgetItem,
          dashboardWidgetVars,
          dashboardWidgetMeth,
        } = getDashboardWidgetTemp(withDashboardWidget);
        const {
          IArticleWidgetPlugin,
          IArticleWidgetItem,
          articleWidgetVars,
          articleWidgetMeth,
        } = getArticleWidgetTemp(withArticleWidget);
        const {
          IProfileTabPlugin,
          IProfileTabItem,
          profileTabVars,
          profileTabMeth,
        } = getProfileTabTemp(withProfileTab);
        const {
          IProfileFieldPlugin,
          IProfileFieldItem,
          profileFieldVars,
          profileFieldMeth,
        } = getProfileFieldTemp(withProfileField);
        const {
          IInfoPanelWidgetPlugin,
          IInfoPanelWidgetItem,
          infoPanelWidgetVars,
          infoPanelWidgetMeth,
        } = getInfoPanelWidgetTemp(withInfoPanelWidget);
        const { IThemePlugin, IThemeItem, themeVars, themeMeth } =
          getThemeTemp(withTheme);
        const {
          ISettingsTabPlugin,
          ISettingsTabItem,
          settingsTabVars,
          settingsTabMeth,
        } = getSettingsTabTemp(withSettingsTab);
        const {
          IArticleBadgePlugin,
          IArticleBadgeItem,
          articleBadgeVars,
          articleBadgeMeth,
        } = getArticleBadgeTemp(withArticleBadge);
        const {
          IItemBadgePlugin,
          IItemBadgeItem,
          itemBadgeVars,
          itemBadgeMeth,
        } = getItemBadgeTemp(withItemBadge);
        const {
          IFilesSelectorPlugin,
          IFilesSelectorItem,
          filesSelectorVars,
          filesSelectorMeth,
        } = getFilesSelectorTemp(withFilesSelector);

        if (withApi) {
          pluginsImpIns += `, ${IApiPlugin}`;
          pluginsIns += `, ${IApiPlugin}`;
        }

        if (withSettings) {
          pluginsImpIns += `, ${ISettingsPlugin}, ${ISettings} `;
          pluginsIns += `, ${ISettingsPlugin}`;
        }

        if (withContextMenu) {
          pluginsImpIns += `, ${IContextMenuPlugin}, ${IContextMenuItem} `;
          pluginsIns += `, ${IContextMenuPlugin}`;
        }

        if (withInfoPanel) {
          pluginsImpIns += `, ${IInfoPanelPlugin}, ${IInfoPanelItem} `;
          pluginsIns += `, ${IInfoPanelPlugin}`;
        }

        if (withMainButton) {
          pluginsImpIns += `, ${IMainButtonPlugin}, ${IMainButtonItem} `;
          pluginsIns += `, ${IMainButtonPlugin}`;
        }

        if (withProfileMenu) {
          pluginsImpIns += `, ${IProfileMenuPlugin}, ${IProfileMenuItem} `;
          pluginsIns += `, ${IProfileMenuPlugin}`;
        }

        if (withEventListener) {
          pluginsImpIns += `, ${IEventListenerPlugin}, ${IEventListenerItem} `;
          pluginsIns += `, ${IEventListenerPlugin}`;
        }

        if (withFile) {
          pluginsImpIns += `, ${IFilePlugin}, ${IFileItem} `;
          pluginsIns += `, ${IFilePlugin}`;
        }

        if (withPostMessage) {
          pluginsImpIns += `, ${IPostMessagePlugin}, ${IPostMessageCallbackMessage} `;
          pluginsIns += `, ${IPostMessagePlugin}`;
        }

        if (withArticle) {
          pluginsImpIns += `, ${IArticleButtonPlugin}, ${IArticleButtonItem} `;
          pluginsIns += `, ${IArticleButtonPlugin}`;
        }

        if (withArticleNavigation) {
          pluginsImpIns += `, ${IArticleNavigationPlugin}, ${IArticleNavigationItem} `;
          pluginsIns += `, ${IArticleNavigationPlugin}`;
        }

        if (withDashboardWidget) {
          pluginsImpIns += `, ${IDashboardWidgetPlugin}, ${IDashboardWidgetItem} `;
          pluginsIns += `, ${IDashboardWidgetPlugin}`;
        }

        if (withArticleWidget) {
          pluginsImpIns += `, ${IArticleWidgetPlugin}, ${IArticleWidgetItem} `;
          pluginsIns += `, ${IArticleWidgetPlugin}`;
        }

        if (withProfileTab) {
          pluginsImpIns += `, ${IProfileTabPlugin}, ${IProfileTabItem} `;
          pluginsIns += `, ${IProfileTabPlugin}`;
        }

        if (withProfileField) {
          pluginsImpIns += `, ${IProfileFieldPlugin}, ${IProfileFieldItem} `;
          pluginsIns += `, ${IProfileFieldPlugin}`;
        }

        if (withInfoPanelWidget) {
          pluginsImpIns += `, ${IInfoPanelWidgetPlugin}, ${IInfoPanelWidgetItem} `;
          pluginsIns += `, ${IInfoPanelWidgetPlugin}`;
        }

        if (withTheme) {
          pluginsImpIns += `, ${IThemePlugin}, ${IThemeItem} `;
          pluginsIns += `, ${IThemePlugin}`;
        }

        if (withSettingsTab) {
          pluginsImpIns += `, ${ISettingsTabPlugin}, ${ISettingsTabItem} `;
          pluginsIns += `, ${ISettingsTabPlugin}`;
        }

        if (withArticleBadge) {
          pluginsImpIns += `, ${IArticleBadgePlugin}, ${IArticleBadgeItem} `;
          pluginsIns += `, ${IArticleBadgePlugin}`;
        }

        if (withItemBadge) {
          pluginsImpIns += `, ${IItemBadgePlugin}, ${IItemBadgeItem} `;
          pluginsIns += `, ${IItemBadgePlugin}`;
        }

        if (withFilesSelector) {
          pluginsImpIns += `, ${IFilesSelectorPlugin}, ${IFilesSelectorItem} `;
          pluginsIns += `, ${IFilesSelectorPlugin}`;
        }

        let nameIns = `${pluginName}`;
        let contentIns = `
  ${status}
          ${apiVars}
          ${settingsVars}
          ${contextMenuVars}
          ${infoPanelVars}
          ${mainButtonVars}
          ${profileMenuVars}
          ${eventListenerVars}
          ${fileVars}
          ${postMessageVars}
          ${articleButtonVars}
          ${articleNavigationVars}
          ${dashboardWidgetVars}
          ${articleWidgetVars}
          ${profileTabVars}
          ${profileFieldVars}
          ${infoPanelWidgetVars}
          ${themeVars}
          ${settingsTabVars}
          ${articleBadgeVars}
          ${itemBadgeVars}
          ${filesSelectorVars}
          ${onLoadCallback}
          ${updateStatus}
          ${getStatus}
          ${setOnLoadCallback}
          ${apiMeth}
          ${settingsMeth}
          ${contextMenuMeth}
          ${infoPanelMeth}
          ${mainButtonMeth}
          ${profileMenuMeth}
          ${eventListenerMeth}
          ${fileMeth}
          ${postMessageMeth}
          ${articleButtonMeth}
          ${articleNavigationMeth}
          ${dashboardWidgetMeth}
          ${articleWidgetMeth}
          ${profileTabMeth}
          ${profileFieldMeth}
          ${infoPanelWidgetMeth}
          ${themeMeth}
          ${settingsTabMeth}
          ${articleBadgeMeth}
          ${itemBadgeMeth}
          ${filesSelectorMeth}`;

        template = template
          .replaceAll("pluginsImpIns", pluginsImpIns)
          .replaceAll("PluginsIns", pluginsIns)
          .replaceAll("NameIns", nameIns)
          .replaceAll("contentIns", contentIns);

        fs.writeFileSync(writePath, template, "utf8");

        break;
      // npm strips files named `.gitignore` from the published package, so the
      // template carries it undotted and it is renamed back on copy.
      case "gitignore":
        fs.writeFileSync(
          writePath.replace(/gitignore$/, ".gitignore"),
          contents,
          "utf8",
        );

        break;
      default:
        fs.writeFileSync(writePath, contents, "utf8");
    }
  };

  copyTemplate(template, name);

  return Promise.all(copyActions);
}

export default createTemplate;
