import React, { createContext, useContext, useMemo, useState } from "react";
import type { Dispatch, ReactNode, SetStateAction } from "react";
import Loading from "../../../../components/feedback/loading";
import LayerSlot from "../../../infrastructure/shared/overlay/LayerSlot";
import { LayerContext } from "../../../infrastructure/shared/overlay/stack";

type LoadingContextValue = { isLoading: boolean; setIsLoading: Dispatch<SetStateAction<boolean>> };

const LoadingContext = createContext<LoadingContextValue>({ isLoading: false, setIsLoading: () => undefined });

type LoadingProviderProps = {
  children: ReactNode;
  /** Language of the text read by screen readers. @default "tr" */
  locale?: Intl.LocalesArgument;
};

const LoadingProvider: React.FC<LoadingProviderProps> = ({ children, locale }) => {
  // states
  const [isLoading, setIsLoading] = useState(false);

  // hooks
  const parentLayers = useContext(LayerContext);

  // variables
  const value = useMemo(() => ({ isLoading, setIsLoading }), [isLoading]);
  const layers = useMemo(
    () => ({ ...parentLayers, loading: isLoading ? <Loading locale={locale} /> : null }),
    [parentLayers, isLoading, locale],
  );

  return (
    <LoadingContext.Provider value={value}>
      <LayerContext.Provider value={layers}>
        {children}
        <LayerSlot only={["loading"]} />
      </LayerContext.Provider>
    </LoadingContext.Provider>
  );
};

LoadingProvider.displayName = "LoadingProvider";

export { LoadingContext, LoadingProvider };
