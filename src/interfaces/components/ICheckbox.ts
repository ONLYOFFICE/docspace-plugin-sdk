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
 * Custom checkbox.
 *
 * <plugin-image src="checkbox.png" dark />
 *
 * @example
 *
 * Privacy policy checkbox with submit button state control
 *
 * ```typescript
 * const submitButton: IButton = {
 *   label: "Submit",
 *   size: ButtonSize.normal,
 *   isDisabled: true,
 *   onClick: () => submitForm()
 * }
 *
 * const privacyCheckbox: ICheckbox = {
 *   isChecked: false,
 *   label: "I agree to the Privacy Policy",
 *   onChange: () => {
 *     privacyCheckbox.isChecked = !privacyCheckbox.isChecked;
 *
 *     return {
 *       actions: [Actions.updateProps, Actions.updateContext],
 *       newProps: privacyCheckbox,
 *       contextProps: [{
 *         name: "submitButton",
 *         props: { ...submitButton, isDisabled: !privacyCheckbox.isChecked }
 *       }]
 *     };
 *   },
 *   truncate: false,
 *   tabIndex: 1,
 *   hasError: false,
 *   name: "privacy-policy",
 *   value: "accepted",
 *   isIndeterminate: false,
 *   isDisabled: false,
 *   title: "Privacy Policy Agreement"
 * }
 * ```
 */
export interface ICheckbox {
  /**
   * Sets the checked state of the checkbox
   */
  isChecked: boolean;

  /**
   * Defines the checkbox label
   */
  label?: string;

  /**
   * Sets a function which is triggered whenever the checkbox input is clicked
   */
  onChange: () => IMessage | void;

  /**
   * Specifies if the word wrapping is disabled or not
   */
  truncate?: boolean;

  /**
   * Defines the checkbox tab index
   */
  tabIndex?: number;

  /**
   * Specifies whether a notification will be sent if an error occurs
   */
  hasError?: boolean;

  /**
   * Defines the HTML "name" property
   */
  name?: string;

  /**
   * Defines the checkbox input value
   */
  value?: string;

  /**
   * Specifies whether the checkbox state will be displayed as a black rectangle in the checkbox when it is set to true
   */
  isIndeterminate?: boolean;

  /**
   * Specifies if the checkbox input is disabled
   */
  isDisabled?: boolean;

  /**
   * Defines the checkbox input title
   */
  title?: string;

  /**
   * Defines the CSS class for styling the component.
   * Can be used to override or extend the default component styles.
   */
  className?: string;
}
