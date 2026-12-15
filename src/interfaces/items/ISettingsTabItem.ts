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

import type { ComponentType } from "react";

import { Devices, SettingsSection, UserRole, UsersType } from "../../enums";

/**
 * Describes a tab the plugin adds to a section of the portal settings, after the section's own
 * tabs. Tabs of one section go in the order of the plugin names.
 * The tab opens at `/portal-settings/<section>/p/<key>`, so its key never clashes with a tab
 * of the portal. The portal draws the tab bar; everything under it is the component.
 *
 * Only the people who can open the section see the tab. A personal plugin adds no settings tab:
 * the settings belong to the whole portal.
 *
 * Set by a plugin implementing [`ISettingsTabPlugin`](../plugins/ISettingsTabPlugin.md).
 *
 * @example
 *
 * ```tsx
 * import { usePluginSettings } from "@onlyoffice/docspace-plugin-sdk/react";
 * import { ISettingsTabItem, SettingsSection } from "@onlyoffice/docspace-plugin-sdk";
 *
 * function DlpRules() {
 *   const settings = usePluginSettings();
 *
 *   return <p>Rules saved: {settings.load() ? "yes" : "no"}</p>;
 * }
 *
 * const dlpTab: ISettingsTabItem = {
 *   key: "dlp-rules",
 *   label: "DLP",
 *   section: SettingsSection.Security,
 *   component: DlpRules,
 * };
 * ```
 */
export interface ISettingsTabItem {
  /**
   * The unique item identifier, across all the installed plugins. It is also the last segment
   * of the tab address, `/portal-settings/<section>/p/<key>`, so use letters, digits and hyphens.
   */
  key: string;

  /** The tab name. */
  label: string;

  /** The settings section whose tab bar gets the tab. */
  section: SettingsSection;

  /**
   * The React component rendered under the tab bar. It can use the hooks from
   * `@onlyoffice/docspace-plugin-sdk/react` and owns its own loading state.
   */
  component: ComponentType;

  /**
   * The types of users who will see the tab, among those who can open the section.
   * If omitted, everyone who can open the section sees the tab.
   */
  usersTypes?: (UserRole | UsersType)[];

  /**
   * The device types on which the tab is displayed.
   * If omitted, the tab is visible on all device types.
   */
  devices?: Devices[];

  /** The IDs of the users who will see the tab. Works like [`users`](IArticleNavigationItem.md#users). */
  users?: string[];

  /** The IDs of the groups whose members will see the tab. Works like [`groups`](IArticleNavigationItem.md#groups). */
  groups?: string[];
}
