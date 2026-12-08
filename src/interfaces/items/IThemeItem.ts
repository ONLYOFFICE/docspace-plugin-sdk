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

import { ThemeBase } from "../../enums/Theme";

/**
 * The colors of a plugin theme, by role. A role is a color of the base theme, not a kind of
 * element: the portal paints everything the base paints with that color in the color given here.
 * The comment of each role names what the base mostly paints with it, and the light and the dark
 * theme do not always give an element the same role: filled buttons have the `divider` color in the
 * light theme and the `control` color in the dark one. A role that is left out keeps its color from
 * the base theme, and so does everything that has no role: the accent colors, which come from the
 * color scheme chosen in Customization, Appearance, and the status colors, such as errors and
 * warnings.
 *
 * A value is a CSS color the browser accepts, such as `#2e3440` or `rgb(46 52 64)`. A value that
 * is not a color is skipped.
 */
export interface IThemePalette {
  /** Pages, dialogs and panels. */
  background?: string;

  /** The sidebar and other secondary surfaces. */
  sidebar?: string;

  /** A hovered row or item. */
  hover?: string;

  /** Selected and pressed items, and some filled controls. */
  control?: string;

  /** Lines between rows and sections, and in the light theme filled buttons. */
  divider?: string;

  /** Borders of fields and cards. */
  border?: string;

  /** The main text. */
  text?: string;

  /** Secondary text, such as descriptions and table columns. */
  textSecondary?: string;

  /** Icons. */
  icon?: string;

  /** Placeholders, captions and disabled items. */
  muted?: string;
}

/**
 * Describes an interface theme the plugin adds to the portal. A theme is drawn over the light or the
 * dark theme of the portal: it repaints the roles of its `palette`, and everything else, images and
 * logos included, comes from that theme.
 *
 * A user picks the theme on the Interface theme tab of the profile; the choice is kept with the
 * account as the plugin name and the theme `key`. While the plugin is off, removed or not offered
 * to the user, the portal shows `base` instead. The sign-in page, the document editor and the
 * content of the dashboard and of the AI sections always show `base`.
 *
 * Set by a plugin implementing [`IThemePlugin`](../plugins/IThemePlugin.md).
 *
 * @example
 *
 * ```ts
 * import { IThemeItem, ThemeBase } from "@onlyoffice/docspace-plugin-sdk";
 *
 * const nord: IThemeItem = {
 *   key: "nord",
 *   label: "Nord",
 *   base: ThemeBase.dark,
 *   palette: {
 *     background: "#2e3440",
 *     sidebar: "#282d38",
 *     hover: "#3b4252",
 *     text: "#eceff4",
 *   },
 * };
 * ```
 */
export interface IThemeItem {
  /**
   * The theme identifier, unique within the plugin. The accounts that chose the theme keep it,
   * so a new key moves them back to `base`.
   */
  key: string;

  /** The theme name on its card in the profile and on its preview tab in Customization. */
  label: string;

  /** The portal theme this theme is drawn over. */
  base: ThemeBase;

  /** The colors of the theme. The preview cards in the profile and in Customization use them too. */
  palette: IThemePalette;
}
