import { useContext } from "react";
import { LoadingContext } from "../contexts/Loading";

/** Yükleniyor katmanını açıp kapatır. `LoadingProvider` ister. */
const useLoading = () => useContext(LoadingContext);

export default useLoading;
