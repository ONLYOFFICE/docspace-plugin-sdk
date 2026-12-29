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

import { Devices, UserRole, UsersType } from "../../enums";
import { INotificationPanel } from "../utils";

/**
 * Describes the messages a plugin adds to a section of the portal in the sidebar: Files, Rooms, Forms
 * or AI Chat. The section keeps one badge: `count` is added to the number of its new files. The panel that
 * opens from the badge shows the messages under `label`, above the new files: the first three at once, the rest
 * on a click. The groups of several plugins go one under another, in the order of the plugin names.
 *
 * To show messages on the plugin's own sidebar entry, use
 * [`notifications`](IArticleNavigationItem.md#notifications) of a navigation item.
 *
 * Set by a plugin implementing [`IArticleBadgePlugin`](../plugins/IArticleBadgePlugin.md). After changing an item
 * through `updateArticleBadgeItem`, return an [`IMessage`](../utils.md#imessage) with
 * [`Actions.updateArticleBadgeItems`](../../enums/Actions.md#updatearticlebadgeitems) to redraw the badge.
 *
 * @example
 *
 * Documents waiting for approval on the Rooms section
 *
 * ```typescript
 * const approvalsItem: IArticleBadgeItem = {
 *   key: "my-plugin-approvals",
 *   section: "rooms",
 *   label: "Approvals",
 *   count: 2,
 *   notifications: {
 *     onLoad: async () => {
 *       const approvals = await loadApprovals();
 *
 *       return {
 *         notifications: approvals.map((approval) => ({
 *           id: approval.id,
 *           date: approval.requestedAt,
 *           title: approval.documentTitle,
 *           text: `${approval.author} is waiting for your approval`,
 *           onClick: () => ({
 *             actions: [Actions.navigate],
 *             navigatePath: `/p/my-plugin-approvals?id=${approval.id}`
 *           })
 *         }))
 *       };
 *     },
 *     onMarkAsRead: () => {
 *       plugin.updateArticleBadgeItem({ ...approvalsItem, count: 0 });
 *
 *       return { actions: [Actions.updateArticleBadgeItems] };
 *     }
 *   }
 * };
 * ```
 */
export interface IArticleBadgeItem {
  /** The unique item identifier, across all the installed plugins. */
  key: string;

  /**
   * The section whose badge gets the messages. While the section is not in the sidebar, for example
   * because its app is switched off, the item is not shown.
   */
  section: "files" | "rooms" | "forms" | "ai-hub";

  /** The heading above the messages in the panel. */
  label: string;

  /**
   * The number added to the section's badge. The item is not shown for `0`.
   *
   * Keep it equal to the number of messages `notifications.onLoad` returns: the badge is drawn before
   * the messages are loaded, and a different number is not corrected afterwards.
   */
  count: number;

  /**
   * The numbers on the rows of the rooms in the list, by room ID: a room's number is added to the number of its
   * new files. The panel that opens from the row shows the messages whose
   * [`roomId`](../utils.md#roomid) is that room, without `onMarkAsRead`: it answers for all the messages at once.
   *
   * It does not depend on `count` and may count something else, for example unread messages of the room's chat
   * while `count` is the number of rooms that have them. The numbers are not shown on private rooms, room
   * templates, archived rooms and the items of the AI Chat section.
   */
  rooms?: Record<string, number>;

  /**
   * The messages behind the `count`. The "Mark as read" button is shared with the new files of the
   * section: one click marks the files as read and calls `onMarkAsRead`.
   */
  notifications: INotificationPanel;

  /**
   * The types of users who will see the messages.
   * If omitted, they are visible to all user types.
   */
  usersTypes?: (UserRole | UsersType)[];

  /**
   * The device types on which the messages are displayed.
   * If omitted, they are visible on all device types.
   */
  devices?: Devices[];

  /**
   * The IDs of the users who will see the messages. Together with `groups`, it limits the item
   * to the listed users and the members of the listed groups; an empty array lists no one.
   * If both are omitted, the messages are visible to everyone. It hides the messages, it does not
   * protect the data behind them.
   */
  users?: string[];

  /**
   * The IDs of the groups whose members will see the messages. See [`users`](#users).
   */
  groups?: string[];
}
