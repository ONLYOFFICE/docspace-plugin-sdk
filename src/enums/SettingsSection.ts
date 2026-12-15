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

/**
 * Defines the sections of the portal settings that take a tab from a plugin.
 * Pass one of them as `section` on [`ISettingsTabItem`](../interfaces/items/ISettingsTabItem.md).
 * A section without its own tabs takes no plugin tab: a plugin that needs a page there adds
 * an [`IArticleNavigationItem`](../interfaces/items/IArticleNavigationItem.md) that appears in
 * [`Section.Settings`](Section.md#settings) instead.
 */
export enum SettingsSection {
  /** Customization: General, Branding, Appearance and the templates */
  Customization = "Customization",

  /** Security: Portal access, Login history and Audit trail */
  Security = "Security",

  /** Backup: Data backup and Automatic backup */
  Backup = "Backup",

  /** Integration: LDAP, SSO, Plugins, Third-party services, SMTP and Document service */
  Integration = "Integration",

  /** AI settings: the models, MCP servers, web search, knowledge and the document agent */
  AI = "AI"
}
