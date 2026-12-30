import React from "react";
import type { ReactElement, ReactNode } from "react";
import type { Errors } from "../types";

/** Doğrulama hatalarını formun içeriğine `errors` prop'u olarak verir. */
const injectErrors = <T extends object>(content: ReactNode, errors: Errors<T>) =>
  React.Children.map(content, (child) =>
    React.isValidElement(child) && typeof child.type !== "string"
      ? React.cloneElement(child as ReactElement<{ errors: Errors<T> }>, { errors })
      : child,
  );

export default injectErrors;
