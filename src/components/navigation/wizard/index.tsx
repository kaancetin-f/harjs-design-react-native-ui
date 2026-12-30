import React from "react";
import Drawer from "../../feedback/drawer";
import type IProps from "./IProps";
import type { IWizardDrawerProps } from "./IProps";
import WizardBase from "./Wizard";

const WizardInline = <TData extends object>(props: IProps<TData>) => <WizardBase {...props} />;

const WizardDrawer = <TData extends object>({
  open,
  placement = "bottom",
  size = "full",
  style,
  ...wizardProps
}: IWizardDrawerProps<TData>) => (
  <Drawer
    open={open}
    placement={placement}
    size={size}
    accessibilityLabel={wizardProps.title}
    config={{ freeContent: true, locale: wizardProps.config?.locale }}
    style={style}
  >
    <WizardBase {...wizardProps} inDrawer />
  </Drawer>
);

WizardInline.displayName = "Wizard";
WizardDrawer.displayName = "Wizard.Drawer";

type WizardComponent = typeof WizardInline & { Drawer: typeof WizardDrawer };

const Wizard = WizardInline as WizardComponent;
Wizard.Drawer = WizardDrawer;

export default Wizard;
