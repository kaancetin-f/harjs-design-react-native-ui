import React, { createContext, useContext, useMemo, useState } from "react";
import type { Dispatch, ReactNode, SetStateAction } from "react";
import Loading from "../../../../components/feedback/loading";
import LayerSlot from "../../../infrastructure/shared/overlay/LayerSlot";
import { LayerContext } from "../../../infrastructure/shared/overlay/stack";

type LoadingContextValue = { isLoading: boolean; setIsLoading: Dispatch<SetStateAction<boolean>> };

const LoadingContext = createContext<LoadingContextValue>({ isLoading: false, setIsLoading: () => undefined });

const LoadingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // states
  const [isLoading, setIsLoading] = useState(false);

  // hooks
  const parentLayers = useContext(LayerContext);

  // variables
  const value = useMemo(() => ({ isLoading, setIsLoading }), [isLoading]);
  const layers = useMemo(
    () => ({ ...parentLayers, loading: isLoading ? <Loading /> : null }),
    [parentLayers, isLoading],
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
