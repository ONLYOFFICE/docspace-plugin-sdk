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

import { ContactType, Devices, RoomsType, Security, UserRole, UsersType } from "../../enums";
import { FilesExst, FilesSecurity, FilesType } from "../../enums/Files";
import type { TInfoPanelTab } from "../utils";

/**
 * Describes a widget in the info panel: a block under the title of the selected file, folder or room,
 * above the content of the tab. Unlike an [`IInfoPanelItem`](IInfoPanelItem.md), it is not a tab:
 * it stays on each of the portal's own tabs, or on those listed in `tabs`, and scrolls with the tab
 * content. Plugin tabs show no widgets. Widgets of several plugins go one under another, in the
 * order of the plugin names.
 *
 * With `contactTypes`, the widget is displayed in the Contacts section, under the name of the
 * selected person or group.
 *
 * The component decides whether there is something to show: when it renders `null`, the panel looks
 * as it does without the plugin. The info panel shows no widgets for several selected items, in the
 * Trash, for room templates and AI agents, and in private rooms.
 *
 * Set by a plugin implementing [`IInfoPanelWidgetPlugin`](../plugins/IInfoPanelWidgetPlugin.md).
 *
 * @example
 *
 * A meeting running in a room, with a button to join it
 *
 * ```tsx
 * import { useEffect, useState } from "react";
 * import { Button, ButtonSize, Text } from "@onlyoffice/apps-ui-kit";
 * import { useCurrentFile } from "@onlyoffice/docspace-plugin-sdk/react";
 * import { FilesType, IInfoPanelWidgetItem } from "@onlyoffice/docspace-plugin-sdk";
 *
 * function MeetingNow() {
 *   const roomId = useCurrentFile()?.id;
 *   const [meeting, setMeeting] = useState<{ title: string; url: string } | null>(null);
 *
 *   useEffect(() => {
 *     setMeeting(null);
 *     if (roomId === undefined) return;
 *     let stale = false;
 *     getRunningMeeting(roomId)
 *       .then((next) => {
 *         if (!stale) setMeeting(next);
 *       })
 *       .catch((error) => console.error("The meeting status did not load", error));
 *     return () => {
 *       stale = true;
 *     };
 *   }, [roomId]);
 *
 *   if (!meeting) return null;
 *
 *   return (
 *     <div>
 *       <Text fontWeight={700}>{meeting.title}</Text>
 *       <Button
 *         primary
 *         scale
 *         size={ButtonSize.normal}
 *         label="Join"
 *         onClick={() => window.open(meeting.url, "_blank", "noopener,noreferrer")}
 *       />
 *     </div>
 *   );
 * }
 *
 * const meetingWidget: IInfoPanelWidgetItem = {
 *   key: "meeting-now",
 *   component: MeetingNow,
 *   filesType: [FilesType.room],
 *   tabs: ["info_members", "info_details"],
 * };
 * ```
 *
 * @example
 *
 * A button to write to a member, under their name in Contacts
 *
 * ```tsx
 * import { Button, ButtonSize } from "@onlyoffice/apps-ui-kit";
 * import { usePluginRuntime } from "@onlyoffice/docspace-plugin-sdk/react";
 * import { ContactType, IInfoPanelWidgetItem } from "@onlyoffice/docspace-plugin-sdk";
 *
 * function WriteToMember() {
 *   const { currentContact, actions } = usePluginRuntime();
 *   if (!currentContact) return null;
 *
 *   return (
 *     <Button
 *       scale
 *       size={ButtonSize.normal}
 *       label="Write"
 *       onClick={() => actions.navigate(`/p/my-chat?user=${currentContact.id}`)}
 *     />
 *   );
 * }
 *
 * const writeWidget: IInfoPanelWidgetItem = {
 *   key: "write-to-member",
 *   component: WriteToMember,
 *   contactTypes: [ContactType.member],
 * };
 * ```
 */
export interface IInfoPanelWidgetItem {
  /** The unique item identifier, across all the installed plugins. */
  key: string;

  /**
   * The React component rendered as the widget. It can use the hooks from
   * `@onlyoffice/docspace-plugin-sdk/react`; [`useCurrentFile`](../../react/hooks.md#usecurrentfile)
   * returns the selected file, folder or room, and `currentContact` of
   * [`usePluginRuntime`](../../react/hooks.md#usepluginruntime) is the selected person or group.
   * Render `null` when there is nothing to show.
   */
  component: ComponentType;

  /**
   * The types of items for which the widget is displayed. Works like
   * [`filesType`](IInfoPanelItem.md#filestype) of an info panel tab.
   * If omitted, the widget is displayed for any item, or only in Contacts if `contactTypes` is specified.
   */
  filesType?: FilesType[];

  /**
   * The people and groups of the Contacts section for which the widget is displayed.
   * Of the other filters, only `itemId`, `usersTypes`, `devices`, `users` and `groups` are checked there.
   * If omitted, the widget is not displayed in Contacts.
   */
  contactTypes?: ContactType[];

  /**
   * The extensions of files for which the widget is displayed.
   * It only works if `FilesType.file` is specified in `filesType`.
   * If omitted, the widget is displayed for any file extension.
   */
  filesExsts?: (FilesExst | string)[];

  /**
   * The types of rooms for which the widget is displayed.
   * It only works when a room is selected: files and folders are not checked against it.
   * If omitted, the widget is displayed for any room type.
   */
  roomType?: RoomsType[];

  /**
   * The security parameters of the selected file, folder or room that will be checked.
   * If all of them are true, the widget is displayed. If omitted, it is ignored.
   */
  itemSecurity?: (FilesSecurity | Security)[];

  /**
   * The identifiers of the files, folders, rooms, people or groups for which the widget is displayed.
   * If omitted, the widget is displayed for any item (subject to the other filters).
   */
  itemId?: (number | string)[];

  /**
   * The portal's info panel tabs on which the widget is displayed: `"info_members"`,
   * `"info_history"`, `"info_details"`, `"info_share"` or `"info_metadata"`, spelled as
   * [`openInfoPanel`](../../react/actions.md#openinfopanel) takes them. If omitted, the widget is
   * displayed on each of the portal's own tabs. Plugin tabs show no widgets, so the key of an
   * [info panel item](IInfoPanelItem.md) here never matches, and a widget that names only such keys
   * is shown nowhere.
   */
  tabs?: TInfoPanelTab[];

  /**
   * The types of users who will see the widget.
   * If omitted, the widget is visible to all user types.
   */
  usersTypes?: (UserRole | UsersType)[];

  /**
   * The device types on which the widget is displayed.
   * If omitted, the widget is visible on all device types.
   */
  devices?: Devices[];

  /** The IDs of the users who will see the widget. Works like [`users`](IArticleNavigationItem.md#users). */
  users?: string[];

  /** The IDs of the groups whose members will see the widget. Works like [`groups`](IArticleNavigationItem.md#groups). */
  groups?: string[];
}
