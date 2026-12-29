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
 * A collection of events that will be processed on the portal side.
 *
 * Pass these values in the `actions` array of an [`IMessage`](../interfaces/utils.md#imessage)
 * returned from an event handler (onClick, onChange, onSubmit, etc.).
 * Most actions read their configuration from the matching `*Props` parameter of the message.
 */
export enum Actions {
  /**
   * Calls a function to update the state of the item which action was passed.
   * It does not work if the [`newProps`](../interfaces/utils.md#imessage) parameter is not passed to the message.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   newProps: {...acceptButton, isDisabled: true},
   *   actions: [Actions.showToast, Actions.updateStatus, Actions.updateProps],
   *   toastProps,
   * }
   * ```
   */
  updateProps = "update-props",

  /**
   * Calls a function to update the state of the parent or child items which were passed.
   * It does not work if the [`contextProps`](../interfaces/utils.md#imessage) parameter is not passed to the message.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateProps, Actions.updateContext],
   *   newProps: {...nameInputProps, value},
   *   contextProps: [
   *     {
   *       name: "accept-button",
   *       props: {
   *         ...acceptButtonProps,
   *         isDisabled: !value,
   *       },
   *     },
   *   ],
   * }
   * ```
   */
  updateContext = "update-context",

  /**
   * Makes the portal re-read the plugin status through
   * [`getStatus`](../interfaces/plugins/IPlugin.md#getstatus) and apply it.
   *
   * @example
   * ```typescript
   * // the plugin has just set its own status to PluginStatus.hide
   * const message: IMessage = {
   *   actions: [Actions.updateStatus],
   * }
   * ```
   */
  updateStatus = "update-status",

  /**
   * Calls a function to update all the context menu items.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateContextMenuItems],
   * }
   * ```
   */
  updateContextMenuItems = "update-context-menu-items",

  /**
   * Calls a function to update all the info panel items.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateInfoPanelItems],
   * }
   * ```
   */
  updateInfoPanelItems = "update-info-panel-items",

  /**
   * Calls a function to update all the main button menu items.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateMainButtonItems],
   * }
   * ```
   */
  updateMainButtonItems = "update-main-button-items",

  /**
   * Calls a function to update all the profile menu items.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateProfileMenuItems],
   * }
   * ```
   */
  updateProfileMenuItems = "update-profile-menu-items",

  /**
   * Calls a function to update all the file items.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateFileItems],
   * }
   * ```
   */
  updateFileItems = "update-file-items",

  /**
   * Calls a function to update all the event listener items.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateEventListenerItems],
   * }
   * ```
   */
  updateEventListenerItems = "update-event-listener-items",

  /**
   * Calls a function to update all the article navigation items.
   * The sidebar is refreshed, so a new "label" or "icon" set through
   * "IArticleNavigationPlugin.updateArticleNavigationItem" becomes visible.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateArticleNavigationItems],
   * }
   * ```
   */
  updateArticleNavigationItems = "update-article-navigation-items",

  /**
   * Calls a function to update all the Home page widgets of the plugin,
   * so a widget added or changed through
   * [`IDashboardWidgetPlugin`](../interfaces/plugins/IDashboardWidgetPlugin.md) becomes visible.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateDashboardWidgetItems],
   * }
   * ```
   */
  updateDashboardWidgetItems = "update-dashboard-widget-items",

  /**
   * Calls a function to update the plugin's sidebar widget,
   * so a widget set through
   * [`IArticleWidgetPlugin`](../interfaces/plugins/IArticleWidgetPlugin.md) becomes visible.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateArticleWidgetItem],
   * }
   * ```
   */
  updateArticleWidgetItem = "update-article-widget-item",

  /**
   * Calls a function to update the plugin's profile tabs,
   * so a tab added or changed through
   * [`IProfileTabPlugin`](../interfaces/plugins/IProfileTabPlugin.md) becomes visible.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateProfileTabItems],
   * }
   * ```
   */
  updateProfileTabItems = "update-profile-tab-items",

  /**
   * Calls a function to update the plugin's rows in the profile card,
   * so a row added or changed through
   * [`IProfileFieldPlugin`](../interfaces/plugins/IProfileFieldPlugin.md) becomes visible.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateProfileFieldItems],
   * }
   * ```
   */
  updateProfileFieldItems = "update-profile-field-items",

  /**
   * Calls a function to update the plugin's widgets in the info panel,
   * so a widget added or changed through
   * [`IInfoPanelWidgetPlugin`](../interfaces/plugins/IInfoPanelWidgetPlugin.md) becomes visible.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateInfoPanelWidgetItems],
   * }
   * ```
   */
  updateInfoPanelWidgetItems = "update-info-panel-widget-items",

  /**
   * Calls a function to update the plugin's tabs in the settings sections,
   * so a tab added or changed through
   * [`ISettingsTabPlugin`](../interfaces/plugins/ISettingsTabPlugin.md) becomes visible.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateSettingsTabItems],
   * }
   * ```
   */
  updateSettingsTabItems = "update-settings-tab-items",

  /**
   * Calls a function to update the plugin's messages on the badges of the sidebar sections,
   * so an item added or changed through
   * [`IArticleBadgePlugin`](../interfaces/plugins/IArticleBadgePlugin.md) becomes visible.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateArticleBadgeItems],
   * }
   * ```
   */
  updateArticleBadgeItems = "update-article-badge-items",

  /**
   * Calls a function to update the plugin's badges on the rooms in the list,
   * so an item added or changed through
   * [`IItemBadgePlugin`](../interfaces/plugins/IItemBadgePlugin.md) becomes visible.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateItemBadgeItems],
   * }
   * ```
   */
  updateItemBadgeItems = "update-item-badge-items",

  /**
   * Calls a function to update the plugin's sections in the window where the user picks a folder to copy
   * files to, so an item added or changed through
   * [`IFilesSelectorPlugin`](../interfaces/plugins/IFilesSelectorPlugin.md) is shown the next time it is opened.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateFilesSelectorItems],
   * }
   * ```
   */
  updateFilesSelectorItems = "update-files-selector-items",

  /**
   * Calls a function to update all the article button items.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateArticleButtonItems],
   * }
   * ```
   */
  updateArticleButtonItems = "update-article-button-items",

  /**
   * Calls a function to display a toast notification after the user actions.
   * It does not work if the [`toastProps`](../interfaces/components/IToast.md) parameter is not passed to the message.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   newProps: {...acceptButton, isDisabled: true},
   *   actions: [Actions.showToast, Actions.updateProps, Actions.updateStatus],
   *   toastProps,
   * }
   * ```
   */
  showToast = "show-toast",

  /**
   * Calls a function to open a modal window for creating certain item (file, folder, etc.).
   * It does not work if the [`createDialogProps`](../interfaces/components/ICreateDialog.md) parameter is not passed to the message.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.showCreateDialogModal],
   *   createDialogProps: {
   *     title: "Create diagram",
   *     startValue: "New diagram",
   *     visible: true,
   *     isCreateDialog: true,
   *     extension: ".drawio",
   *     onSave: async (e: any, value: string) => {
   *       await drawIo.createNewFile(value)
   *     },
   *     onCancel: (e: any) => {
   *       drawIo.setCurrentFolderId(null)
   *     },
   *     onClose: (e: any) => {
   *       drawIo.setCurrentFolderId(null)
   *     },
   *   },
   * }
   * ```
   */
  showCreateDialogModal = "show-create-dialog-modal",

  /**
   * Calls a function to update a modal window for creating certain item (file, folder, etc.).
   * It does not work if the [`createDialogProps`](../interfaces/components/ICreateDialog.md) parameter is not passed to the message.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateCreateDialogModal],
   *   createDialogProps: {
   *     ...newDiagramDialog,
   *     title: "some title value",
   *   },
   * };
   * ```
   */
  updateCreateDialogModal = "update-create-dialog-modal",

  /**
   * Calls a function to open a modal window.
   * It does not work if the [`modalDialogProps`](../interfaces/components/IModalDialog.md) parameter is not passed to the message.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.showModal],
   *   modalDialogProps: openFromUrlProps,
   * }
   * ```
   */
  showModal = "show-modal",

  /**
   * Calls a function to close a modal window.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.closeModal],
   * }
   * ```
   */
  closeModal = "close-modal",

  /**
   * Calls a function to send a message to a frame.
   * It does not work if the [`postMessage`](../interfaces/utils.md#ipostmessage) parameter is not passed to the message or the specified frame is not found.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.sendPostMessage],
   *   postMessage: {
   *     frameId: this.frameId,
   *     message: {
   *       action: "export",
   *       format: this.format,
   *       xml: msg.xml,
   *       spinKey: "export",
   *     },
   *   },
   * }
   * ```
   */
  sendPostMessage = "send-post-message",

  /**
   * Calls a function to show HTML a plugin does not control — a mail body, an HTML file — in one of the plugin's frames, on the portal's html-frame page, where its images, styles and fonts load from any site.
   * It does not work if the [`htmlFrameProps`](../interfaces/utils.md#ihtmlframe) parameter is not passed to the message or the specified frame is not found.
   *
   * @example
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
  showHtmlInFrame = "show-html-in-frame",

  /**
   * Calls a function to save the data that was transferred in the [`settings`](../interfaces/utils.md#imessage) parameter
   * and returns it in the "setAdminPluginSettingsValue" method each time the plugin is requested.
   * It functions only when the "Save" button is clicked in the "Settings" block.
   *
   * @example
   * ```typescript
   * const onSaveButtonClick = (): IMessage => {
   *   return {
   *     actions: [Actions.saveSettings, Actions.showToast],
   *     settings: JSON.stringify({ apiKey: apiKeyInput.value }),
   *     toastProps: [{ type: ToastType.success, title: "Settings saved" }],
   *   };
   * }
   * ```
   */
  saveSettings = "save-settings",

  /**
   * Calls a function to display a selector.
   * It does not work if the [`selectorProps`](../interfaces/components/Selector.md) parameter is not passed to the message.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.showSelector],
   *   selectorProps: {
   *     type: SelectorType.Base,
   *     props: { ...selectorProps },
   *   },
   * }
   * ```
   */
  showSelector = "show-selector",

  /**
   * Calls a function to update a selector.
   * It does not work if the [`selectorProps`](../interfaces/components/Selector.md) parameter is not passed to the message.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateSelector],
   *   selectorProps: {
   *     type: SelectorType.Base,
   *     props: { ...selectorProps },
   *   },
   * }
   * ```
   */
  updateSelector = "update-selector",

  /**
   * Calls a function to close a selector.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.closeSelector],
   * }
   * ```
   */
  closeSelector = "close-selector",

  /**
   * Calls a function to add operations in floating button.
   * Multiple plugins can show operations simultaneously - they will be aggregated.
   * It does not work if the [`floatingOperationsButtonProps`](../interfaces/components/IFloatingOperationsButton.md) parameter is not passed to the message.
   *
   * :::note
   * Each floating operations is identified by its id. Calling this action again
   * will not replace the previous operations.
   * :::
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.addFloatingOperationsButton],
   *   floatingOperationsButtonProps: { ...floatingOperationsButtonProps },
   * }
   * ```
   */
  addFloatingOperationsButton = "add-floating-operations-button",

  /**
   * Calls a function to update operations in floating button.
   * It does not work if the [`floatingOperationsButtonProps`](../interfaces/components/IFloatingOperationsButton.md) parameter is not passed to the message.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateFloatingOperationsButton],
   *   floatingOperationsButtonProps: { ...floatingOperationsButtonProps },
   * }
   * ```
   *
   * @example
   *
   * :::note
   * To update the status directly, use the `dispatchMessage` callback from the `onLoad` event.
   * :::
   *
   * ```typescript
   * const uploadButton: IFloatingOperationsButton = {
   *   id: "upload-button",
   *   onLoad: (dispatchMessage) => {
   *     dispatchMessage({
   *       actions: [Actions.updateFloatingOperationsButton],
   *       floatingOperationsButtonProps: { ...uploadButton, operationsCompleted: true },
   *     })
   *   },
   * }
   * ```
   */
  updateFloatingOperationsButton = "update-floating-operations-button",

  /**
   * Calls a function to remove the floating operations.
   * It does not work if the [`floatingOperationsButtonPropsId`](../interfaces/components/IFloatingOperationsButton.md) parameter is not passed to the message.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.removeFloatingOperationsButton],
   *   floatingOperationsButtonPropsId: floatingOperationsButtonProps.id,
   * }
   * ```
   */
  removeFloatingOperationsButton = "remove-floating-operations-button",

  /**
   * Calls a function to show a notification card: a question to the user in the top right corner.
   * The card is passed in the [`notificationCardProps`](../interfaces/components/INotificationCard.md) parameter.
   * A plugin has one card at a time: the same `id` updates it, another `id` replaces it.
   * Available from version 4.1.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.showNotificationCard],
   *   notificationCardProps: {
   *     id: "call-42",
   *     title: "Alice Sherman is calling",
   *     buttons: [{ label: "Accept", primary: true, onClick: acceptCall }],
   *   },
   * }
   * ```
   */
  showNotificationCard = "show-notification-card",

  /**
   * Calls a function to close the notification card of the plugin. The `onClose` function of the card is not called.
   * It does not work if the [`notificationCardId`](../interfaces/utils.md#imessage) parameter is not passed to
   * the message or a card with another `id` is on the screen.
   * Available from version 4.1.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.closeNotificationCard],
   *   notificationCardId: "call-42",
   * }
   * ```
   */
  closeNotificationCard = "close-notification-card",

  /**
   * Calls a function to navigate to the specified path.
   * The portal starts the navigation and goes straight on to the actions listed
   * after it, without waiting for the new page. From version 4.1, a path that is already open replaces
   * the current history entry instead of adding one, and on a phone the sidebar closes.
   * It does not work if the [`navigatePath`](../interfaces/utils.md#imessage) parameter is not passed to the message.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.navigate],
   *   navigatePath: "/rooms/shared/12345",
   * }
   * ```
   */
  navigate = "navigate",

  /**
   * Calls a function to open the plugin info panel.
   * The tab to open is passed in the [`infoPanelTab`](../interfaces/utils.md#imessage) parameter.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.openInfoPanel],
   *   infoPanelTab: "info_details",
   * }
   * ```
   */
  openInfoPanel = "open-info-panel",

  /**
   * Calls a function to open the plugin media viewer.
   * The viewer configuration is passed in the [`mediaViewerProps`](../interfaces/components/IMediaViewer.md) parameter.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.showMediaViewer],
   *   mediaViewerProps: { ...mediaViewerProps, fileId: file.id },
   * }
   * ```
   */
  showMediaViewer = "show-media-viewer",

  /**
   * Calls a function to update the plugin media viewer.
   * The new configuration is passed in the [`mediaViewerProps`](../interfaces/components/IMediaViewer.md) parameter
   * and replaces the current one, so pass all fields again. A different `fileId` opens that file.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.updateMediaViewer],
   *   mediaViewerProps: { ...mediaViewerProps, fileId: nextId },
   * }
   * ```
   */
  updateMediaViewer = "update-media-viewer",

  /**
   * Calls a function to close the plugin media viewer.
   *
   * @example
   * ```typescript
   * const message: IMessage = {
   *   actions: [Actions.closeMediaViewer],
   * }
   * ```
   */
  closeMediaViewer = "close-media-viewer"
}
