import ButtonBase from "./Button";
import ButtonGroup from "./group";

type ButtonComponent = typeof ButtonBase & { Group: typeof ButtonGroup };

// Button.Action ve Button.Split 2. dalgada eklenecek
const Button = ButtonBase as ButtonComponent;
Button.Group = ButtonGroup;

export default Button;
