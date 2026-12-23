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

import { TReturnMessage } from "../utils";

/**
 * A button of a notification card.
 */
export interface INotificationCardButton {
  /** The button text. */
  label: string;

  /** Specifies whether the button is highlighted as the main answer. */
  primary?: boolean;

  /**
   * A function that is executed when the button is clicked. This function can be asynchronous.
   * The card closes on the click, `onClose` is not called.
   */
  onClick?: () => TReturnMessage;
}

/**
 * A card that asks the user for an answer: an incoming call, a request for approval, an invitation.
 * It appears in the top right corner over any page of the portal, does not block the page and does not
 * take the focus. To tell the user about a result, use a toast instead.
 *
 * To show the card, return an [`IMessage`](../utils.md#imessage) with
 * [`Actions.showNotificationCard`](../../enums/Actions.md#shownotificationcard) in `actions`
 * and pass the card in `notificationCardProps`. To take it back, use
 * [`Actions.closeNotificationCard`](../../enums/Actions.md#closenotificationcard) with `notificationCardId`.
 *
 * A plugin has one card at a time. The same `id` updates the card on the screen, another `id` replaces it.
 * The portal shows the cards of at most three plugins, the next ones wait for a free place.
 *
 * Available from version 4.1. Earlier versions ignore the action.
 *
 * @example
 *
 * An incoming call
 *
 * ```typescript
 * const showIncomingCall = (call: ICall): IMessage => ({
 *   actions: [Actions.showNotificationCard],
 *   notificationCardProps: {
 *     id: call.id,
 *     avatar: call.callerAvatar,
 *     title: `${call.callerName} is calling`,
 *     text: "Video call",
 *     buttons: [
 *       {
 *         label: "Accept",
 *         primary: true,
 *         onClick: () => ({
 *           actions: [Actions.navigate],
 *           navigatePath: `/p/my-plugin-calls?call=${call.id}`
 *         })
 *       },
 *       { label: "Decline", onClick: () => declineCall(call.id) }
 *     ],
 *     timeout: 30000,
 *     onClose: () => declineCall(call.id)
 *   }
 * });
 *
 * // the caller hung up
 * const hideIncomingCall = (call: ICall): IMessage => ({
 *   actions: [Actions.closeNotificationCard],
 *   notificationCardId: call.id
 * });
 * ```
 */
export interface INotificationCard {
  /** The card identifier within the plugin. */
  id: string;

  /** The first line of the card: who or what asks for an answer. It takes at most two lines, the rest is cut. */
  title: string;

  /** The text under the title. It takes at most two lines, the rest is cut. */
  text?: string;

  /**
   * The card display icon. The icon image must be uploaded to the "assets" folder.
   * Only the image name with the extension must be specified in this field. The required icon size is 40x40 px.
   * If neither `icon` nor `avatar` is specified, the icon of the plugin is shown.
   */
  icon?: string;

  /**
   * The address of the picture of the person the card is about. It is shown as a circle instead of the `icon`.
   * For a person without a picture, pass an empty string: the initials from the title are shown.
   */
  avatar?: string;

  /** The answers. At most two buttons are shown. */
  buttons?: INotificationCardButton[];

  /**
   * The time in milliseconds after which the card closes on its own. It starts over when the card is updated.
   * If it is not specified or equals 0, the card stays until the user answers or closes it.
   */
  timeout?: number;

  /**
   * A function that is executed when the card goes away without an answer: the user closed it or the time
   * ran out. This function can be asynchronous. It is not called when the plugin itself closes or replaces the card.
   */
  onClose?: () => TReturnMessage;
}
