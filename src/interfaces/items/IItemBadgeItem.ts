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
import { TReturnMessage } from "../utils";

/**
 * Describes a badge of a plugin on a room: a small mark that tells the state of the room,
 * for example a running meeting.
 */
export interface IItemBadge {
  /**
   * The badge icon. The icon must be an SVG image uploaded to the "assets" folder. It is drawn
   * in one color, the color of the badge, so only the shape of the image matters.
   */
  icon: string;

  /**
   * A short text or a number after the icon; a long text is cut. A text is not shown in tiles, and no
   * label is shown on phones, so say the same in `tooltip`.
   */
  label?: string | number;

  /**
   * What the badge says. It is shown on hover, on a click if the badge has no `onClick`, and in the
   * list behind the "+N" button, and is read out by screen readers.
   */
  tooltip: string;

  /**
   * A function that is executed when the badge is clicked, once for a double click. The click does not open the room.
   * This function can be asynchronous. If omitted, the badge is only a mark.
   */
  onClick?: () => TReturnMessage;
}

/**
 * Describes the badges a plugin puts on the rooms in the list. A badge stands beside the portal's own
 * badges of the room. When several badges are meant for one room, the first one is shown and the
 * rest open from a "+N" button next to it, in the order of the plugin names.
 *
 * The badges are for a state. To show the number of unread messages, use
 * [`IArticleBadgeItem`](IArticleBadgeItem.md): `count` for a section and
 * [`rooms`](IArticleBadgeItem.md#rooms) for the rooms in the list.
 *
 * Set by a plugin implementing [`IItemBadgePlugin`](../plugins/IItemBadgePlugin.md). After changing an item
 * through `updateItemBadgeItem`, return an [`IMessage`](../utils.md#imessage) with
 * [`Actions.updateItemBadgeItems`](../../enums/Actions.md#updateitembadgeitems) to redraw the badges.
 *
 * @example
 *
 * The rooms where a meeting is running
 *
 * ```typescript
 * const showMeetings = async (): Promise<IMessage> => {
 *   const meetings = await loadRunningMeetings();
 *   const rooms: Record<string, IItemBadge> = {};
 *
 *   meetings.forEach(({ roomId, people, url }) => {
 *     rooms[roomId] = {
 *       icon: "camera.svg",
 *       label: people,
 *       tooltip: `Meeting is running, ${people} in it`,
 *       onClick: () => {
 *         window.open(url, "_blank", "noopener");
 *       }
 *     };
 *   });
 *
 *   plugin.updateItemBadgeItem({ key: "my-plugin-meetings", rooms });
 *
 *   return { actions: [Actions.updateItemBadgeItems] };
 * };
 * ```
 */
export interface IItemBadgeItem {
  /** The unique item identifier, across all the installed plugins. */
  key: string;

  /**
   * The badges by the ID of the room. A room that is not listed has no badge.
   * The badges are not shown on private rooms, room templates, archived rooms and the items of the AI Chat section.
   */
  rooms: Record<string, IItemBadge>;

  /**
   * The types of users who will see the badges.
   * If omitted, they are visible to all user types.
   */
  usersTypes?: (UserRole | UsersType)[];

  /**
   * The device types on which the badges are displayed.
   * If omitted, they are visible on all device types.
   */
  devices?: Devices[];

  /**
   * The IDs of the users who will see the badges. Together with `groups`, it limits the item
   * to the listed users and the members of the listed groups; an empty array lists no one.
   * If both are omitted, the badges are visible to everyone. It hides the badges, it does not
   * protect the data behind them.
   */
  users?: string[];

  /**
   * The IDs of the groups whose members will see the badges. See [`users`](#users).
   */
  groups?: string[];
}
