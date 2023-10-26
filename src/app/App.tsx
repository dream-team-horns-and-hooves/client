import { GlobalState } from "@/store/globalState";
import {AppLayout} from "@/layouts";
import {Home} from "@/pages";

export const App = () => (
  <GlobalState>
    <AppLayout>
      <Home/>
    </AppLayout>
  </GlobalState>
);
