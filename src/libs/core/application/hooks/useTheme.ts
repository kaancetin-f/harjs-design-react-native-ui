import { useContext } from "react";
import { HarContext } from "../contexts/Har";

/** Etkin tema: `color`, `mode`, `pick` ve `font`. */
const useTheme = () => useContext(HarContext);

export default useTheme;
