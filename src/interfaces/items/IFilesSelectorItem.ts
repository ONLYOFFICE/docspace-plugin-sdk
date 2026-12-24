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

/** A folder or a file of the plugin's section. */
export type TFilesSelectorEntry = {
  /** The ID, unique among the folders or the files of the section. The ID of a folder comes back in `folderId`. */
  id: string | number;
  /** The name. The name of a file includes its extension, which defines the file icon. */
  label: string;
  /**
   * Whether it is a file or a folder. If omitted, it is a folder. In the copy window a file is always grayed out and
   * only shows what the folder already contains; in the selector the plugin opens itself it can be selected.
   */
  itemType?: "file" | "folder";
  /** If true, it is grayed out: the folder cannot be opened, the file cannot be selected. */
  isDisabled?: boolean;
  /** The picture shown instead of the folder or file icon: a 32x32 file from the plugin's `assets` folder. */
  icon?: string;
};

/** Which folders and files of the section to return. */
export type TFilesSelectorRequest = {
  /** The ID of the open folder. It is `undefined` at the top level of the section. */
  folderId?: string | number;
  /** The text in the search field, an empty string when there is none. Return only the entries that match it. */
  search: string;
  /** The number of folders and files already loaded. It is `0` for the first page. */
  startIndex: number;
};

/** A page of folders and files. */
export type TFilesSelectorPage = {
  /**
   * The folders and files, in the order they are shown. With an empty array the folder is shown as having
   * neither, so return its files even where they cannot be selected.
   */
  items: TFilesSelectorEntry[];
  /**
   * If true, `getItems` is called again with the next `startIndex` when the list is scrolled to the end. A page
   * with no `items` ends the list.
   */
  hasNextPage?: boolean;
  /** If true, the open folder itself cannot be chosen: the button is disabled until a file is selected in it. */
  isSubmitDisabled?: boolean;
  /** If true, the **New folder** row is not shown in the open folder. It is only needed with `onCreateFolder`. */
  isCreateFolderDisabled?: boolean;
};

/** The folder the user creates. */
export type TFilesSelectorNewFolder = {
  /** The ID of the open folder, where the new one is created. It is `undefined` at the top level of the section. */
  folderId?: string | number;
  /** The name entered by the user. */
  label: string;
};

/** What the user copies and where. */
export type TFilesSelectorCopy = {
  /** The files and folders of the portal to copy. */
  items: {
    /** The ID of the file or folder. */
    id: string | number;
    /** Whether it is a file or a folder. */
    itemType: "file" | "folder";
  }[];
  /** The ID of the chosen folder. It is `undefined` for the top level of the section. */
  folderId?: string | number;
  /** The name of the chosen folder, or the `label` of the section for its top level. */
  folderTitle: string;
};

/**
 * Describes a section the plugin adds to the window where the user picks a folder to copy files to. The section
 * is listed after the sections of the portal. The portal draws the list, the search and the buttons; the plugin
 * returns the folders and files of its service and copies the files itself.
 *
 * The section is not shown when files are moved or copied from an encrypted room, and in the selector a plugin
 * opens with [`Actions.showSelector`](../../enums/Actions.md#showselector): such a selector takes its sections in
 * [`sections`](../components/Selector.md#tfilesselector).
 *
 * Set by a plugin implementing [`IFilesSelectorPlugin`](../plugins/IFilesSelectorPlugin.md). After changing an item
 * through `updateFilesSelectorItem`, return an [`IMessage`](../utils.md#imessage) with
 * [`Actions.updateFilesSelectorItems`](../../enums/Actions.md#updatefilesselectoritems). The change is visible the
 * next time the window is opened.
 *
 * @example
 *
 * Copying files to the deals of a CRM
 *
 * ```typescript
 * const crmItem: IFilesSelectorItem = {
 *   key: "my-plugin-crm",
 *   label: "CRM",
 *   icon: "crm.svg",
 *   getItems: async ({ folderId, search, startIndex }) => {
 *     const { deals, total } = await loadDeals({ parentId: folderId, search, offset: startIndex });
 *
 *     return {
 *       items: deals.map((deal) => ({ id: deal.id, label: deal.name })),
 *       hasNextPage: startIndex + deals.length < total,
 *       isSubmitDisabled: folderId === undefined
 *     };
 *   },
 *   onCopy: async ({ items, folderId, folderTitle }) => {
 *     await copyToDeal(items, folderId);
 *
 *     return {
 *       actions: [Actions.showToast],
 *       toastProps: [{ type: ToastType.success, title: `Copied to ${folderTitle}` }]
 *     };
 *   }
 * };
 * ```
 */
export interface IFilesSelectorItem {
  /** The unique item identifier, across all the installed plugins. */
  key: string;

  /** The name of the section. */
  label: string;

  /**
   * The icon of the section: a 16x16 file from the plugin's `assets` folder. An SVG shape with
   * `fill="currentColor"` takes the color of the portal's section icons in every theme. Other colors are kept
   * as they are, so they have to be readable in the light and the dark theme.
   */
  icon: string;

  /**
   * Returns the folders and files to list. Called when the user opens the section or a folder, searches, or scrolls
   * the list to the end.
   *
   * If it throws an error, the error message is shown. The user goes back to the list of sections if a folder did not
   * open, and keeps the entries already loaded if a search or a next page failed.
   */
  getItems: (request: TFilesSelectorRequest) => Promise<TFilesSelectorPage>;

  /**
   * Creates a folder in the open one and returns it; the portal adds it to the list. With this callback the list
   * starts with the **New folder** row, except for the folders returned with `isCreateFolderDisabled`.
   *
   * If it throws an error, the error message is shown and nothing is added.
   */
  onCreateFolder?: (params: TFilesSelectorNewFolder) => Promise<TFilesSelectorEntry>;

  /**
   * Copies the files after the user confirms the folder. The window stays open with a loader on the button until
   * the callback finishes, then it closes and the returned message is handled. If it throws an error, the error
   * message is shown and the window stays open. The user can close the window earlier: the callback is not
   * interrupted, and its message is still handled.
   *
   * To show the progress of a long copying, do not wait for it here: return
   * [`Actions.addFloatingOperationsButton`](../../enums/Actions.md#addfloatingoperationsbutton) and copy the files
   * in its [`onLoad`](../components/IFloatingOperationsButton.md#onload).
   */
  onCopy: (params: TFilesSelectorCopy) => TReturnMessage;

  /**
   * The types of users who will see the section.
   * If omitted, it is visible to all user types.
   */
  usersTypes?: (UserRole | UsersType)[];

  /**
   * The device types on which the section is displayed.
   * If omitted, it is visible on all device types.
   */
  devices?: Devices[];

  /**
   * The IDs of the users who will see the section. Together with `groups`, it limits the item
   * to the listed users and the members of the listed groups; an empty array lists no one.
   * If both are omitted, the section is visible to everyone. It hides the section, it does not
   * protect the data behind it.
   */
  users?: string[];

  /**
   * The IDs of the groups whose members will see the section. See [`users`](#users).
   */
  groups?: string[];
}
