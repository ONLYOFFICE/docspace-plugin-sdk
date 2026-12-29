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

import { IMessage } from "../utils";

/**
 * Custom toggle button input for binary state controls.
 *
 * <plugin-image src="toggle-button.png" dark />
 *
 * @example
 *
 * View switcher with custom margin
 *
 * ```typescript
 * const compactViewToggle: IToggleButton = {
 *   label: "Compact view",
 *   isChecked: false,
 *   onChange: () => {
 *     compactViewToggle.isChecked = !compactViewToggle.isChecked;
 *
 *     return {
 *       actions: [Actions.updateProps],
 *       newProps: compactViewToggle
 *     };
 *   },
 *   style: {
 *     marginLeft: "16px"
 *   }
 * }
 * ```
 *
 * @example
 *
 * Permission-aware notification settings
 *
 * ```typescript
 * const notificationsToggle: IToggleButton = {
 *   label: "Enable Notifications",
 *   isChecked: true,
 *   isDisabled: !hasNotificationPermission,
 *   onChange: () => {
 *     notificationsToggle.isChecked = !notificationsToggle.isChecked;
 *
 *     return {
 *       actions: [Actions.updateProps, Actions.showToast],
 *       newProps: notificationsToggle,
 *       toastProps: [{
 *         type: ToastType.info,
 *         title: notificationsToggle.isChecked ? "Notifications enabled" : "Notifications disabled",
 *         timeout: 3000
 *       }]
 *     };
 *   }
 * }
 * ```
 *
 * @example
 *
 * Styled auto-save control with custom background
 *
 * ```typescript
 * const autoSaveToggle: IToggleButton = {
 *   label: "Auto-save",
 *   isChecked: true,
 *   onChange: () => {
 *     autoSaveToggle.isChecked = !autoSaveToggle.isChecked;
 *
 *     return {
 *       actions: [Actions.updateProps],
 *       newProps: autoSaveToggle
 *     };
 *   },
 *   style: {
 *     backgroundColor: "#f5f5f5",
 *     padding: "8px",
 *     borderRadius: "4px"
 *   }
 * }
 * ```
 */
export interface IToggleButton {
  /** Defines the toggle button label
   */
  label?: string;

  /** Specifies whether the toggle button is enabled
   */
  isChecked: boolean;

  /** Sets a function which is triggered whenever the toggle button is clicked
   */
  onChange: () => IMessage | void;

  /** Specifies whether the toggle button is disabled
   */
  isDisabled?: boolean;

  /** Defines the toggle button CSS style
   */
  style?: any;

  /**
   * Defines the CSS class for styling the component.
   * Can be used to override or extend the default component styles.
   */
  className?: string;
}
