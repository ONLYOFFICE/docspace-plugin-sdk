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
 * Utility types for plugin messaging, return values, and panel navigation.
 * @packageDocumentation
 */

import { Actions } from "../../enums";
import {
  IBox,
  IButton,
  ICheckbox,
  IComboBox,
  ICreateDialog,
  IFloatingOperationsButton,
  IFrame,
  IImage,
  IInput,
  ILabel,
  IModalDialog,
  INotificationCard,
  ISkeleton,
  IText,
  ITextArea,
  IToast,
  IToggleButton,
  IMediaViewer
} from "../components";
import { TSelector } from "../components/Selector";

/**
 * Defines the info panel tab to open.
 */
export type TInfoPanelTab =
  | "info_members"
  | "info_history"
  | "info_details"
  | "info_share"
  | "info_metadata"
  | string;

/**
 * The properties that are used to send a message to a frame.
 * If the frame ID is not specified or the frame with such an ID does not exist, then nothing changes.
 *
 * @example
 *
 * Document preview frame communication
 *
 * ```typescript
 * const previewMessage: IPostMessage = {
 *   frameId: "document-preview-frame",
 *   message: {
 *     action: "zoom",
 *     scale: 1.5,
 *     position: { x: 100, y: 200 }
 *   }
 * };
 * ```
 */
export interface IPostMessage {
  /** Defines the frame ID */
  frameId: string;

  /** Defines a message that will be sent to a frame */
  message: { [key: string]: any };
}

/**
 * A message which is returned when any item interacts with a user (onClick, onChange, onSelect, etc.).
 *
 * @example
 *
 * Form submission with toast notification. The submit button returns the message, so `newProps`
 * updates the button and `contextProps` updates the input.
 *
 * ```typescript
 * const formSubmissionMessage: IMessage = {
 *   actions: [Actions.updateProps, Actions.showToast, Actions.updateContext],
 *   newProps: { ...submitButton, label: "Submitted", isDisabled: true },
 *   toastProps: [{
 *     type: ToastType.success,
 *     title: "Your data has been saved successfully"
 *   }],
 *   contextProps: [{
 *     name: "email-input",
 *     props: { ...emailInput, value: "user@example.com", isDisabled: true }
 *   }]
 * };
 * ```
 *
 * @example
 *
 * Dynamic form field updates with error handling. The country combo box returns the message
 * and fills the combo box of states.
 *
 * ```typescript
 * const fieldUpdateMessage: IMessage = {
 *   actions: [Actions.updateProps, Actions.showToast, Actions.updateContext],
 *   newProps: {
 *     ...countrySelect,
 *     selectedOption: { key: "us", label: "United States" }
 *   },
 *   toastProps: [{
 *     type: ToastType.error,
 *     title: "Please complete all required fields"
 *   }],
 *   contextProps: [{
 *     name: "state-select",
 *     props: {
 *       ...stateSelect,
 *       options: [
 *         { key: "ca", label: "California" },
 *         { key: "ny", label: "New York" }
 *       ],
 *       isDisabled: false
 *     }
 *   }]
 * };
 * ```
 */
export interface IMessage {
  /**
   * Defines a collection of events that will be processed on the portal side.
   * The specified actions will be performed depending on the set of values.
   */
  actions?: Actions[];

  /**
   * Defines the properties that update the state of the items which interact with the users.
   * They replace all the current properties of the item, so pass the complete set.
   * This parameter is used only with Actions.updateProps.
   */
  newProps?: IInput | ICheckbox | IToggleButton | IButton | ITextArea | IComboBox;

  /**
   * Defines the properties that display a toast notification after the user actions.
   * This parameter is used only with Actions.showToast.
   */
  toastProps?: IToast[];

  /**
   * Defines the properties that update the state of the parent or child item after the event was executed.
   * Contains an array of objects with:
   * - name: Defines the item name
   * - props: Defines the new properties for the parent or child item. They replace all its current properties
   */
  contextProps?: {
    name: string;
    props:
      | IBox
      | IButton
      | ICheckbox
      | IComboBox
      | IFrame
      | IImage
      | IInput
      | ILabel
      | ISkeleton
      | IText
      | ITextArea
      | IToggleButton;
  }[];

  /**
   * Defines the properties that display the default dialog box for creating a file/folder managed by the plugin.
   * This parameter is used only with Actions.showCreateDialogModal.
   */
  createDialogProps?: ICreateDialog;

  /**
   * Defines the properties that display the modal window.
   * This parameter is used only with Actions.showModal.
   */
  modalDialogProps?: IModalDialog;

  /**
   * Defines the properties that display the selector.
   * This parameter is used only with Actions.showSelector and Actions.updateSelector.
   */
  selectorProps?: TSelector;

  /**
   * Defines the configuration for the floating operations button that displays progress of long-running operations.
   * Used with Actions.addFloatingOperationsButton to create a new button or Actions.updateFloatingOperationsButton to update existing one.
   * The button appears as a floating action button in the bottom-right corner. Multiple plugins can show operations simultaneously.
   */
  floatingOperationsButtonProps?: IFloatingOperationsButton;

  /**
   * Unique identifier for the floating operations button to remove.
   * Used only with Actions.removeFloatingOperationsButton to close a specific operations panel.
   * The ID should match the `id` property of the IFloatingOperationsButton that was previously added.
   */
  floatingOperationsButtonPropsId?: string;

  /**
   * Defines the notification card that asks the user for an answer.
   * This parameter is used only with Actions.showNotificationCard.
   */
  notificationCardProps?: INotificationCard;

  /**
   * Specifies the ID of the notification card to close.
   * This parameter is used only with Actions.closeNotificationCard.
   */
  notificationCardId?: string;

  /**
   * Defines the properties that are used to send a message to a frame.
   * If the frame ID is not specified or the frame with such an ID does not exist, then nothing changes.
   * This parameter is used only with Actions.sendPostMessage.
   */
  postMessage?: IPostMessage;

  /**
   * Defines the frame and the HTML to show in it on the portal's html-frame page.
   * If the frame with such an ID does not exist, then nothing changes.
   * This parameter is used only with Actions.showHtmlInFrame.
   */
  htmlFrameProps?: IHtmlFrame;

  /**
   * Defines the administrator or owner plugin settings to store, one string of at most
   * 4096 characters, 255 before version 4.1 (see [`ISettingsPlugin`](plugins/ISettingsPlugin.md)).
   * This parameter is used only with Actions.saveSettings.
   *
   * @remarks Unlike `save` in the React settings client, the action does not pass the
   * settings to the plugin class: it receives them the next time it loads.
   */
  settings?: string;

  /**
   * Defines the path to navigate to.
   * The portal starts the navigation and goes straight on to the actions listed
   * after navigate, without waiting for the new page.
   * This parameter is used only with Actions.navigate.
   */
  navigatePath?: string;

  /**
   * Defines the info panel tab to open.
   * This parameter is used only with Actions.openInfoPanel.
   */
  infoPanelTab?: TInfoPanelTab;

  /**
   * Defines the properties for the media viewer.
   * This parameter is used only with Actions.showMediaViewer and Actions.updateMediaViewer.
   */
  mediaViewerProps?: IMediaViewer;
}

/**
 * HTML that a plugin does not control — a mail body, an HTML file — to show in one of
 * the plugin's frames, so that its images, styles and fonts load from wherever they are
 * without adding those sites to the portal's Content Security Policy.
 *
 * The portal points the frame at `/static/html-frame/html-frame.html` and hands the
 * HTML over to it. The page has a policy of its own, under which images, styles, fonts
 * and media load from any site, and puts the HTML into a frame sandboxed without
 * `allow-scripts` and `allow-same-origin`: the content runs no script and cannot reach
 * the portal, and the sites it loads from are not sent the portal's address. A link with
 * `target="_blank"` opens in a new tab; any other link opens inside the frame.
 *
 * The page isolates the content but does not clean it. Before handing the HTML over,
 * remove `meta` (a `refresh` would take the frame to another site), `base`, forms, and
 * remote images the reader has not asked for, and give links `target="_blank"`.
 *
 * @example
 *
 * Showing a mail body in a frame of a modal dialog
 *
 * ```typescript
 * const message: IMessage = {
 *   actions: [Actions.showHtmlInFrame],
 *   htmlFrameProps: {
 *     frameId: "mail-body-frame",
 *     html: cleanHtml,
 *     title: subject,
 *   },
 * }
 * ```
 */
export interface IHtmlFrame {
  /** The `id` of the `iframe` to show the HTML in, already in the document. The portal takes over its `src`, `srcdoc` and `sandbox` attributes; its size and style stay the plugin's. */
  frameId: string;

  /** A whole HTML document or a fragment, already cleaned. New HTML sent to the same frame replaces what it shows. */
  html: string;

  /** The accessible title of the frame the content is shown in, e.g. the message subject. */
  title?: string;
}

/**
 * A message which is returned from the postMessage callback.
 * It is similar to {@link IMessage} but with a reduced set of available actions.
 *
 * @example
 *
 * Handling a postMessage callback with a toast notification
 *
 * ```typescript
 * const postMessageResponse: IPostMessageCallbackMessage = {
 *   actions: [Actions.showToast],
 *   toastProps: [{
 *     type: ToastType.success,
 *     title: "Frame message processed successfully"
 *   }]
 * };
 * ```
 */
export interface IPostMessageCallbackMessage {
  /**
   * Defines a collection of events that will be processed on the portal side.
   * Only the following actions are available:
   * updateContextMenuItems, updateInfoPanelItems, updateMainButtonItems,
   * updateProfileMenuItems, updateFileItems, updateEventListenerItems,
   * showToast, showCreateDialogModal, showModal, closeModal, showSelector,
   * showMediaViewer, closeMediaViewer, addFloatingOperationsButton,
   * removeFloatingOperationsButton, showNotificationCard, closeNotificationCard,
   * navigate, openInfoPanel.
   */
  actions?: (
    | Actions.updateContextMenuItems
    | Actions.updateInfoPanelItems
    | Actions.updateMainButtonItems
    | Actions.updateProfileMenuItems
    | Actions.updateFileItems
    | Actions.updateEventListenerItems
    | Actions.showToast
    | Actions.showCreateDialogModal
    | Actions.showModal
    | Actions.showSelector
    | Actions.showMediaViewer
    | Actions.addFloatingOperationsButton
    | Actions.navigate
    | Actions.openInfoPanel
    | Actions.closeModal
    | Actions.closeMediaViewer
    | Actions.removeFloatingOperationsButton
    | Actions.showNotificationCard
    | Actions.closeNotificationCard
  )[];

  /**
   * Defines the properties that display a toast notification after the user actions.
   * This parameter is used only with Actions.showToast.
   */
  toastProps?: IToast[];

  /**
   * Defines the properties that display the default dialog box for creating a file/folder managed by the plugin.
   * This parameter is used only with Actions.showCreateDialogModal.
   */
  createDialogProps?: ICreateDialog;

  /**
   * Defines the properties that display the modal window.
   * This parameter is used only with Actions.showModal.
   */
  modalDialogProps?: IModalDialog;

  /**
   * Defines the properties that display the selector.
   * This parameter is used only with Actions.showSelector.
   */
  selectorProps?: TSelector;

  /**
   * Defines the configuration for the floating operations button that displays progress of long-running operations.
   * Used with Actions.addFloatingOperationsButton to create a new button.
   */
  floatingOperationsButtonProps?: IFloatingOperationsButton;

  /**
   * Unique identifier for the floating operations button to remove.
   * Used with Actions.removeFloatingOperationsButton to close a specific operations panel.
   * The ID should match the `id` property of the IFloatingOperationsButton that was previously added.
   */
  floatingOperationsButtonPropsId?: IFloatingOperationsButton["id"];

  /**
   * Defines the notification card that asks the user for an answer.
   * This parameter is used only with Actions.showNotificationCard.
   */
  notificationCardProps?: INotificationCard;

  /**
   * Specifies the ID of the notification card to close.
   * This parameter is used only with Actions.closeNotificationCard.
   */
  notificationCardId?: INotificationCard["id"];

  /**
   * Defines the path to navigate to.
   * The portal starts the navigation and goes straight on to the actions listed
   * after navigate, without waiting for the new page.
   * This parameter is used only with Actions.navigate.
   */
  navigatePath?: string;

  /**
   * Defines the info panel tab to open.
   * This parameter is used only with Actions.openInfoPanel.
   */
  infoPanelTab?: TInfoPanelTab;
}

/**
 * A file or another object that a message of the notification panel refers to.
 *
 * @example
 *
 * File that opens on a page of the plugin and shows the room it is in
 *
 * ```typescript
 * const attachment: INotificationAttachment = {
 *   title: "Q4 budget.xlsx",
 *   icon: "sheet.svg",
 *   onClick: () => ({
 *     actions: [Actions.navigate],
 *     navigatePath: "/p/my-plugin-viewer?file=42"
 *   }),
 *   onLocationClick: () => ({
 *     actions: [Actions.navigate],
 *     navigatePath: "/rooms/shared/12345/filter?folder=12345"
 *   })
 * };
 * ```
 */
export interface INotificationAttachment {
  /** The name of the attachment, shown as plain text. */
  title: string;

  /**
   * The attachment display icon. The icon image must be uploaded to the "assets" folder.
   * Only the image name with the extension must be specified in this field. The required icon size is 24x24 px.
   */
  icon?: string;

  /**
   * A function that is executed when the attachment is clicked. This function can be asynchronous.
   * The panel closes on the click. If omitted, the attachment cannot be clicked.
   */
  onClick?: () => TReturnMessage;

  /**
   * A function that is executed when the "Open location" icon next to the attachment is clicked.
   * This function can be asynchronous. The panel closes on the click. If omitted, there is no icon.
   */
  onLocationClick?: () => TReturnMessage;
}

/**
 * One message in the notification panel. Only `id`, `date` and `title` are required, so the same
 * type describes a chat message, a mail, a task or a changed document. The title, the text and the
 * attachment names are shown as plain text.
 *
 * @example
 *
 * Unread chat with an attached file
 *
 * ```typescript
 * const notification: INotification = {
 *   id: "chat-42",
 *   date: "2026-12-21T09:30:00Z",
 *   title: "Kate Morgan",
 *   text: "The final numbers are in the attachment",
 *   avatar: "/storage/userPhotos/kate.png",
 *   attachments: [{ title: "Q4 budget.xlsx", icon: "sheet.svg" }],
 *   onClick: () => ({
 *     actions: [Actions.navigate],
 *     navigatePath: "/p/my-plugin-chat?chat=42"
 *   })
 * };
 * ```
 */
export interface INotification {
  /** The unique message identifier within the panel. */
  id: string;

  /**
   * The ID of the room the message belongs to: the panel that opens from the row of that room shows it as well.
   * It works with [`rooms`](items/IArticleBadgeItem.md#rooms) of an article badge item.
   */
  roomId?: string | number;

  /**
   * The time of the message in the ISO 8601 format. The newest messages go first.
   * The time is not shown next to the message: add it to the `text` if the user needs it.
   */
  date: string;

  /** The first line of the message: the sender, the chat or the mail subject. */
  title: string;

  /** The text under the title. It takes at most two lines, the rest is cut. */
  text?: string;

  /**
   * The message display icon. The icon image must be uploaded to the "assets" folder.
   * Only the image name with the extension must be specified in this field. The required icon size is 24x24 px.
   * If neither `icon` nor `avatar` is specified, the icon of the item is shown, or the icon of the
   * plugin when the item has none.
   */
  icon?: string;

  /**
   * The address of the sender's picture. It is shown as a circle instead of the `icon`.
   * For a sender without a picture, pass an empty string: the initials from the title are shown.
   */
  avatar?: string;

  /** The files or other objects the message refers to, listed under the text. */
  attachments?: INotificationAttachment[];

  /**
   * A function that is executed when the message is clicked. This function can be asynchronous.
   * The panel closes on the click.
   */
  onClick?: () => TReturnMessage;
}

/**
 * The notification panel of an item: the list of messages that opens from the item's badge.
 * The plugin supplies the messages, the portal draws them in its own look.
 *
 * @example
 *
 * Unread chats of a messenger
 *
 * ```typescript
 * const notifications: INotificationPanel = {
 *   onLoad: async () => {
 *     const chats = await loadUnreadChats();
 *
 *     return {
 *       notifications: chats.map((chat) => ({
 *         id: chat.id,
 *         date: chat.updatedAt,
 *         title: chat.name,
 *         text: chat.lastMessage
 *       }))
 *     };
 *   },
 *   onMarkAsRead: async () => {
 *     await markAllChatsAsRead();
 *     plugin.updateArticleNavigationItem({ ...chatItem, badge: 0 });
 *
 *     return { actions: [Actions.updateArticleNavigationItems] };
 *   }
 * };
 * ```
 */
export interface INotificationPanel {
  /**
   * A function that returns the messages. It is executed every time the panel opens, so the plugin
   * keeps no list of its own. If it fails, the user gets an error and the messages are not shown.
   */
  onLoad: () => Promise<{ notifications: INotification[] }>;

  /**
   * A function that is executed when the "Mark as read" button is clicked. This function can be asynchronous.
   * The number on the badge is the plugin's own: reset it here and return the action that redraws the item,
   * [`Actions.updateArticleNavigationItems`](../enums/Actions.md#updatearticlenavigationitems) or
   * [`Actions.updateArticleBadgeItems`](../enums/Actions.md#updatearticlebadgeitems).
   * If omitted, the panel has no button.
   */
  onMarkAsRead?: () => TReturnMessage;
}

/**
 * Describes a return message of a postMessage event handler.
 */
export type TReturnPostMessage =
  | Promise<IPostMessageCallbackMessage>
  | Promise<void>
  | void
  | IPostMessageCallbackMessage;

/**
 * Describes a return message.
 */
export type TReturnMessage = Promise<IMessage> | Promise<void> | void | IMessage;
