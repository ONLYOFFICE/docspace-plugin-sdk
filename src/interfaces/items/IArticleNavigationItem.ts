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

import { Devices, UserRole, UsersType } from "../../enums";
import { Section } from "../../enums/Section";
import { IMessage, INotificationPanel } from "../utils";

/**
 * Shows a navigation item as a card: in the apps block of the Home page (`dashboardCard`)
 * or on the Developer Tools overview (`developerToolsCard`).
 * The card takes the item's label, icon and access and keeps the portal's own look.
 */
export interface IDashboardCard {
  /** The card description. If omitted, the plugin description from its manifest is used. */
  description?: string;

  /** The label of the card button. If omitted, the button reads "Open". */
  buttonLabel?: string;

  /**
   * A function that is executed when the card button is clicked. This function can be asynchronous.
   * If omitted, the button opens the item's page.
   */
  onClick?: () => Promise<IMessage> | Promise<void> | IMessage | void;
}

/**
 * Describes a navigation item that will be embedded in the article sidebar as a first-class
 * navigation entry. When the user clicks the item, ONLYOFFICE Apps navigates to a dedicated plugin
 * section page where the `component` is rendered.
 *
 * Items are registered by a plugin implementing
 * [`IArticleNavigationPlugin`](../plugins/IArticleNavigationPlugin.md). After changing an
 * item through `updateArticleNavigationItem`, return an
 * [`IMessage`](../utils.md#imessage) with
 * [`Actions.updateArticleNavigationItems`](../../enums/Actions.md#updatearticlenavigationitems)
 * to apply the change to the sidebar.
 *
 * <plugin-image src="article-navigation-item.png" dark />
 *
 * :::info
 * The section page is a full portal page, not a panel. The component is
 * rendered inside the ONLYOFFICE Apps application tree, so it inherits the portal theme.
 * See the [`article-navigation` sample](https://github.com/ONLYOFFICE/docspace-plugin-sdk/tree/master/samples/article-navigation)
 * for a working build configuration.
 * :::
 *
 * @example
 *
 * Navigation item with a React section
 *
 * ```tsx
 * import { useEffect, useState } from "react";
 * import { usePluginAPI } from "@onlyoffice/docspace-plugin-sdk/react";
 * import { IArticleNavigationItem, Section, UserRole } from "@onlyoffice/docspace-plugin-sdk";
 *
 * type Room = { id: number; title: string };
 *
 * function RoomsOverview() {
 *   const api = usePluginAPI();
 *   const [rooms, setRooms] = useState<Room[] | null>(null);
 *
 *   useEffect(() => {
 *     api
 *       .get<{ folders: Room[] }>("/files/rooms")
 *       .then((rooms) => setRooms(rooms.folders));
 *   }, []);
 *
 *   if (!rooms) return <p>Loading rooms…</p>;
 *
 *   return (
 *     <div>
 *       <h1>Rooms overview</h1>
 *       <p>{rooms.length} rooms available.</p>
 *       <ul>
 *         {rooms.map((room) => (
 *           <li key={room.id}>{room.title}</li>
 *         ))}
 *       </ul>
 *     </div>
 *   );
 * }
 *
 * const overviewItem: IArticleNavigationItem = {
 *   key: "my-plugin-overview",
 *   label: "Rooms overview",
 *   icon: "icon.svg",
 *   component: RoomsOverview,
 *   usersTypes: [UserRole.owner, UserRole.fullAdmin],
 *   appears: [Section.Files]
 * };
 * ```
 *
 * @example
 *
 * Renaming the item from inside its own section
 *
 * The component mutates the item through the plugin instance and then asks ONLYOFFICE Apps
 * to redraw the sidebar with `Actions.updateArticleNavigationItems`.
 *
 * ```tsx
 * import { usePluginActions } from "@onlyoffice/docspace-plugin-sdk/react";
 * import { IArticleNavigationItem } from "@onlyoffice/docspace-plugin-sdk";
 *
 * function CounterSection() {
 *   const { updateArticleNavigationItems } = usePluginActions();
 *
 *   const bump = () => {
 *     visits += 1;
 *     plugin.updateArticleNavigationItem({ ...counterItem, label: `Visits (${visits})` });
 *     updateArticleNavigationItems();
 *   };
 *
 *   return <button type="button" onClick={bump}>Count this visit</button>;
 * }
 *
 * let visits = 0;
 *
 * const counterItem: IArticleNavigationItem = {
 *   key: "my-plugin-counter",
 *   label: "Visits (0)",
 *   icon: "icon.svg",
 *   component: CounterSection
 * };
 * ```
 *
 * @example
 *
 * Unread counter with the messages in a panel
 *
 * ```tsx
 * const chatItem: IArticleNavigationItem = {
 *   key: "my-plugin-chat",
 *   label: "Chat",
 *   icon: "icon.svg",
 *   component: ChatSection,
 *   badge: 2,
 *   notifications: {
 *     onLoad: async () => ({
 *       notifications: [
 *         {
 *           id: "1",
 *           date: "2026-12-21T09:30:00Z",
 *           title: "Kate Morgan",
 *           text: "Can you look at the budget today?"
 *         },
 *         {
 *           id: "2",
 *           date: "2026-12-20T16:05:00Z",
 *           title: "Support",
 *           text: "Ticket 4821 was escalated"
 *         }
 *       ]
 *     }),
 *     onMarkAsRead: () => {
 *       plugin.updateArticleNavigationItem({ ...chatItem, badge: 0 });
 *
 *       return { actions: [Actions.updateArticleNavigationItems] };
 *     }
 *   }
 * };
 * ```
 */

export interface IArticleNavigationItem {
  /**
   * The unique item identifier used to recognize the item.
   * It becomes a part of the plugin section URL, so it must be unique
   * across all the installed plugins: two items sharing the same key
   * override each other. Use letters, digits and hyphens.
   */
  key: string;

  /**
   * The text label displayed next to the icon when the sidebar is expanded.
   */
  label: string;

  /**
   * The counter shown on the item, for example the number of unread messages.
   * Nothing is shown for `0`, an empty string or no value.
   */
  badge?: number | string;

  /**
   * The messages behind the `badge`: hovering over the badge or clicking it opens a panel with them.
   * If omitted, the badge is only a counter. There is nothing to open while the badge is not shown.
   */
  notifications?: INotificationPanel;

  /**
   * The item display icon. The icon image must be uploaded to the "assets" folder.
   * Only the image name with the extension must be specified in this field. The required icon size is 20x20 px.
   * Otherwise, it will be compressed to this size. The icon must be an SVG image with a `viewBox`.
   */
  icon: string;

  /**
   * A React component rendered on the plugin section page when this navigation item is active.
   * The component can use `usePluginActions`, `usePluginAPI` and other hooks
   * from `@onlyoffice/docspace-plugin-sdk/react`, and owns its own loading state —
   * fetch in a `useEffect` and render a placeholder until the data arrives.
   */
  component: ComponentType;

  /**
   * The types of users who will see this navigation item.
   * If omitted, the item is visible to all user types.
   */
  usersTypes?: (UserRole | UsersType)[];

  /**
   * The device types on which this navigation item is displayed.
   * If omitted, the item is visible on all device types.
   */
  devices?: Devices[];

  /**
   * The sections in which this navigation item is displayed.
   * If omitted, the item is visible in Files, Accounts and Settings:
   * Developer Tools shows it only when `Section.DeveloperTools` is listed.
   */
  appears?: Section[];

  /**
   * The IDs of the users who will see this navigation item. Together with `groups`, it limits the item
   * to the listed users and the members of the listed groups; an empty array lists no one.
   * If both are omitted, the item is visible to everyone. It hides the item, it does not protect
   * the data behind it.
   */
  users?: string[];

  /**
   * The IDs of the groups whose members will see this navigation item. See [`users`](#users).
   */
  groups?: string[];

  /**
   * Shows the item as a card on the Home page as well, to everyone who sees the item.
   * If omitted, the item has no card.
   */
  dashboardCard?: IDashboardCard;

  /**
   * Shows the item as a card on the Developer Tools overview as well, after the portal's own
   * tools, to everyone who sees the item there. The card is shown only when `appears` lists
   * `Section.DeveloperTools`.
   */
  developerToolsCard?: IDashboardCard;

  /**
   * Specifies the sub-items shown under this item in the sidebar, like the sub-sections of the
   * portal's own sections. Each sub-item opens its own section page, so its `key` must be unique
   * across all the installed plugins as well. A sub-item is shown only while this item is shown,
   * and only in the sections of this item: its own `appears` can narrow them, not add to them.
   * To change a sub-item, update this item with the new `items`. Max level of the menu is 2.
   */
  items?: Omit<IArticleNavigationItem, "items">[];
}
