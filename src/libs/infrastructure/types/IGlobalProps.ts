import type { ReactNode } from "react";
import type { Border, Color, FontWeight, Icon, Sizes, Status, Variants } from ".";

export interface IChildrenProps {
  /**
   * The content to be rendered inside the component.
   * Can be a string, a single React element, or multiple elements.
   *
   * @example
   * ```jsx
   * <Component>Hello, World!</Component>
   * ```
   */
  children?: ReactNode;
}

export interface IVariantProps {
  /**
   * Specifies the visual style variant of the component.
   *
   * - `filled`: Solid background with contrasting text.
   * - `outlined`: Transparent background with a solid border.
   * - `dashed`: Transparent background with a dashed border.
   * - `borderless`: Text only (no background or border).
   * - `surface` / `surface-borderless`: Soft background, with or without a border.
   *
   * @example
   * ```jsx
   * <Component variant="filled">Hello, World!</Component>
   * ```
   */
  variant?: Variants;
}

export interface IStatusProps {
  /**
   * Determines the semantic status and color scheme of the component.
   *
   * @example
   * ```jsx
   * <Component status="success">Success Message</Component>
   * ```
   */
  status?: Status;
}

export interface IColorProps {
  /**
   * Sets the theme or specific color of the component.
   *
   * @example
   * ```jsx
   * <Component color="blue">Hello, World!</Component>
   * ```
   */
  color?: Color;
}

export interface IBorderProps {
  /**
   * Configures the component's border styles and corner radii.
   *
   * - `radius`: Corner radius from the Figma scale. `full` gives a capsule shape.
   *
   * @example
   * ```jsx
   * <Component border={{ radius: "4" }}>
   * Content
   * </Component>
   * ```
   */
  border?: Border;
}

export interface IIconProps {
  /**
   * Configures an icon element inside the component, including its layout and alignment.
   *
   * - `element`: The element representing the icon.
   * - `position` (optional): The position of the icon relative to the component text.
   * - `start`: Placed before the text.
   * - `end`: Placed after the text.
   *
   * @example
   * ```jsx
   * <Component
   * icon={{
   * element: <Icon icon="Add" />,
   * position: "start"
   * }}
   * >
   * Click Me!
   * </Component>
   * ```
   */
  icon?: Icon;
}

export interface ISizeProps {
  size?: Sizes;
}

export interface IUpperCaseProps {
  /**
   * If `true`, transforms all text inside the component to uppercase.
   *
   * @default false
   * @example
   * ```jsx
   * <Component upperCase>
   * this will be uppercase
   * </Component>
   * ```
   */
  upperCase?: boolean;
}

export interface IFontWeightProps {
  /**
   * Sets the font weight of the component text.
   *
   * Accepts numeric font-weight tokens from `100` to `900`.
   *
   * @example
   * ```jsx
   * <Component fontWeight="600">Semi-bold text</Component>
   * ```
   */
  fontWeight?: FontWeight;
}

export interface IValidationProps {
  /**
   * Error message of the field. The field takes the error color while a text is given.
   *
   * @example
   * ```jsx
   * <Component validation={{ text: "This field is required." }} />
   * ```
   */
  validation?: { text?: string };
}

export interface IDisabledProps {
  /**
   * If `true`, the component does not respond to touches and is drawn faded.
   *
   * @default false
   */
  disabled?: boolean;
}
