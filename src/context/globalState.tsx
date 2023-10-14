import { ReadonlySignal, Signal, computed, signal } from "@preact/signals";
import { createContext } from "preact";
import { useContext } from "preact/hooks";

type GlobalState = {
  resources: Signal<File[]>;
  isAnyFileLoaded: ReadonlySignal<boolean>;
};

const GlobalContext = createContext({} as GlobalState);

type Props = {
  children: preact.ComponentChildren;
};
function createAppState() {
  const resources = signal([]);

  const isAnyFileLoaded = computed(() => !!resources.value[0]);

  return { resources, isAnyFileLoaded };
}

export const GlobalState = ({ children }: Props) => {
  return <GlobalContext.Provider value={createAppState()}>{children}</GlobalContext.Provider>;
};

export const useCoreContext = () => useContext(GlobalContext);
