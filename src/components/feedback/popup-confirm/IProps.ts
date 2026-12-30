import type { ConfirmAskPayload } from "../../../libs/core/application/contexts/Notification";

interface IProps extends ConfirmAskPayload {
  isOpen: boolean;
  onConfirm: (confirm: boolean) => void;
  config?: {
    /** @default "tr" */
    locale?: Intl.LocalesArgument;
  };
}

export default IProps;
