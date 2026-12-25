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

import { FilesExst, FilesSecurity, Security } from "../../../enums";
import { FilterType } from "../../../enums/Utility";
import {
  TFilesSelectorEntry,
  TFilesSelectorNewFolder,
  TFilesSelectorPage,
  TFilesSelectorRequest
} from "../../items/IFilesSelectorItem";
import { TReturnMessage } from "../../utils";
import {
  TBreadCrumbItem,
  TSelectorBaseProps,
  TSelectorCancelButton,
  TSelectorHeader,
  TSelectorLifecycleEvents,
  TSelectorSearchCreate,
  TSelectorSubmitButton
} from "./IBaseSelector";

/**
 * Defines the properties for a file and folder selector component.
 *
 * @see {@link TSelectorHeader} - Header configuration properties
 * @see {@link TSelectorBaseProps} - Common base properties (id, className)
 * @see {@link TSelectorLifecycleEvents} - Lifecycle callbacks (onLoad, onClose)
 * @see {@link TSelectorSearchCreate} - Search and create functionality
 * @see {@link TSelectorCancelButton} - Cancel button properties
 * @see {@link TSelectorSubmitButton} - Submit button properties (partial)
 *
 * @example
 * ```typescript
 * // This example demonstrates a file selector for choosing a location to save a file.
 * // It includes a footer input for the filename, breadcrumbs for navigation, and
 * // custom logic to disable the submit button in the root directory.
 *
 * const filesSelectorProps: TFilesSelector = {
 *   // Defines the text and visibility of the header.
 *   withHeader: true,
 *   headerProps: {
 *     label: "Save File As",
 *   },
 *
 *   // The text to display on the main action button.
 *   submitButtonLabel: "Save",
 *   // Enables and sets the text for the cancel button.
 *   withCancelButton: true,
 *   cancelButtonLabel: "Cancel",
 *   // A callback function that is executed when the user clicks the cancel button.
 *   onCancel: () => ({ actions: [Actions.closeSelector] }),
 *
 *   // Enables breadcrumbs for easy navigation through folders.
 *   withBreadCrumbs: true,
 *   // Enables the search functionality.
 *   withSearch: true,
 *   // Allows users to create new folders within the selector.
 *   withCreate: true,
 *
 *   // Adds an input field in the footer, typically for a filename.
 *   withFooterInput: true,
 *   footerInputHeader: "File name",
 *   currentFooterInputValue: "Untitled Document",
 *
 *   // A callback function to determine if the submit button should be disabled.
 *   getIsDisabled: ({ isRoot }) => {
 *     // In this case, disable the submit button if the user is in the root directory.
 *     return isRoot;
 *   },
 *
 *   // A callback function that is executed when the user clicks the submit button.
 *   onSubmit: (payload) => {
 *     // The `payload` object contains information about the selected location and filename.
 *     console.log("File save details:", payload);
 *
 *     // After submission, close the selector and show a confirmation message.
 *     return {
 *       actions: [Actions.closeSelector, Actions.showToast],
 *       toastProps: [{
 *         type: ToastType.success,
 *         title: `File saved as ${payload.fileName}`,
 *       }],
 *     };
 *   },
 * };
 * ```
 */
export type TFilesSelector = TSelectorHeader &
  TSelectorBaseProps &
  TSelectorLifecycleEvents &
  TSelectorSearchCreate &
  TSelectorCancelButton &
  Pick<TSelectorSubmitButton, "submitButtonLabel"> & {
    /**
     * If true, allows multiple items to be selected. The files selected in one of the plugin's own `sections` come
     * together to `onSubmit` of that section.
     */
    isMultiSelect?: boolean;
    /** If true, displays breadcrumb navigation. */
    withBreadCrumbs?: boolean;
    /** The ID of the folder to open by default. */
    currentFolderId?: string | number;
    /** If true, displays only rooms at the root level. */
    isRoomsOnly?: boolean;
    /**
     * If true, the root level lists the AI chat section, with its Instructions and Knowledge rooms, where the portal
     * offers it. These rooms accept only some file types, so the section is not listed by default.
     */
    withAIChat?: boolean;
    /** If true, opens the root directory by default. */
    openRoot?: boolean;
    /** A descriptive text displayed within the selector. */
    descriptionText?: string;
    /** If true, displays an input field in the footer. */
    withFooterInput?: boolean;
    /** The header text for the footer input. */
    footerInputHeader?: string;
    /** The initial value for the footer input. */
    currentFooterInputValue?: string;
    /** If true, displays a checkbox in the footer. */
    withFooterCheckbox?: boolean;
    /** The label for the footer checkbox. */
    footerCheckboxLabel?: string;
    /** File type filter. */
    filterParam?: FilterType;
    /**
     * The sections of the plugin at the root level, after the portal's ones. They let the user choose between
     * the portal and an outside service in one window. Set `openRoot` and `withBreadCrumbs` to show the root level.
     *
     * With `filterParam` the user can select the files of a section as well as the files of the portal; without it
     * they are grayed out. The filter itself is not applied to a section: return only the files that fit.
     *
     * Inside a section, its own callbacks replace `onSubmit`, `onSelect`, `getIsDisabled` and `withCreate`
     * of the selector.
     */
    sections?: TFilesSelectorSection[];
    /** A callback function to determine if the submit button should be disabled. */
    getIsDisabled: (params: TGetIsDisabledParams) => boolean;
    /** A callback function that is triggered when the submit button is clicked. */
    onSubmit?: (params: TOnSubmitParams) => TReturnMessage;
    /** A callback function that is triggered when an item is selected. */
    onSelect?: (id: string | number | undefined) => TReturnMessage;
  };

/**
 * What the user has chosen in a section of the plugin.
 */
export type TFilesSelectorSectionSubmit = {
  /** The ID of the open folder. It is `undefined` for the top level of the section. */
  folderId?: string | number;
  /** The name of the open folder, or the `label` of the section for its top level. */
  folderTitle: string;
  /**
   * The selected files of the section. With `isMultiSelect` there can be several, from other folders of the section
   * too. It is empty when the user chose the open folder.
   */
  files: Pick<TFilesSelectorEntry, "id" | "label">[];
  /** The name of the file entered in the footer input. */
  fileName: string;
  /** The checked state of the footer checkbox. */
  isChecked: boolean;
};

/**
 * Describes a section the plugin adds to the file selector it opens. The portal draws the list, the search and the
 * buttons; the plugin returns the folders and files of its service and handles the choice.
 *
 * To add a section to the window where the user picks a folder to copy files to,
 * use [`IFilesSelectorItem`](../items/IFilesSelectorItem.md).
 *
 * @example
 *
 * Attaching a file from the portal or from a CRM
 *
 * ```typescript
 * const filesSelectorProps: TFilesSelector = {
 *   submitButtonLabel: "Attach",
 *   openRoot: true,
 *   withBreadCrumbs: true,
 *   withSearch: true,
 *   filterParam: FilterType.DocumentsOnly,
 *   getIsDisabled: ({ selectedFileInfo }) => !selectedFileInfo,
 *   onSubmit: ({ selectedFileInfo }) => attachPortalFile(selectedFileInfo),
 *   sections: [
 *     {
 *       key: "crm",
 *       label: "CRM",
 *       icon: "crm.svg",
 *       getItems: async ({ folderId, search, startIndex }) => {
 *         const { files, total } = await loadCrmFiles({ parentId: folderId, search, offset: startIndex });
 *
 *         return {
 *           items: files.map(({ id, name }) => ({ id, label: name, itemType: "file" })),
 *           hasNextPage: startIndex + files.length < total,
 *           isSubmitDisabled: true
 *         };
 *       },
 *       onSubmit: ({ files }) => attachCrmFiles(files)
 *     }
 *   ]
 * };
 * ```
 */
export type TFilesSelectorSection = {
  /** The section identifier, unique among the sections of the selector. */
  key: string;
  /** The name of the section. */
  label: string;
  /**
   * The icon of the section: a 16x16 file from the plugin's `assets` folder. An SVG shape with
   * `fill="currentColor"` takes the color of the portal's section icons in every theme.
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
   * Called instead of `onSubmit` of the selector when the user confirms a folder or files of the section. The button
   * shows a loader until the callback finishes. Return [`Actions.closeSelector`](../../enums/Actions.md#closeselector)
   * to close the selector. If it throws an error, the error message is shown and the selector stays open.
   */
  onSubmit: (params: TFilesSelectorSectionSubmit) => TReturnMessage;
};

/**
 * Represents information about a selected file.
 * @inline
 */
type TSelectedFileInfo = {
  /** The unique identifier of the file. */
  id: string | number;
  /** The title or name of the file. */
  title: string;
  /** The file extension (e.g., 'docx', 'pdf'). */
  fileExst?: FilesExst | string;
};

/**
 * Defines the parameters passed to the `onSubmit` callback for the file selector.
 * @inline
 */
type TOnSubmitParams = {
  /** The ID of the selected item (file or folder). */
  selectedItemId: string | number | undefined;
  /** The title of the folder where the submission occurred. */
  folderTitle: string;
  /** The name of the file entered in the footer input. */
  fileName: string;
  /** The checked state of the footer checkbox. */
  isChecked: boolean;
  /** Detailed information about the selected file, if any. */
  selectedFileInfo: TSelectedFileInfo | null;
  /** The current breadcrumb trail at the time of submission. */
  breadCrumbs?: TBreadCrumbItem[];
};

/**
 * Defines the parameters for the `getIsDisabled` callback function.
 * @inline
 */
type TGetIsDisabledParams = {
  /** The ID of the currently selected item. */
  selectedItemId: string | number | undefined;
  /** The type of the selected item ('rooms' or 'files'). */
  selectedItemType?: "rooms" | "files";
  /** The security level of the selected item. */
  selectedItemSecurity?: FilesSecurity | Security;
  /** Detailed information about the selected file. */
  selectedFileInfo: TSelectedFileInfo | null;
  /** If true, this is the initial load of the selector. */
  isFirstLoad: boolean;
  /** If true, the selected item is a folder that should be disabled. */
  isDisabledFolder?: boolean;
  /** If true, the selector is currently at the root level. */
  isRoot: boolean;
};
