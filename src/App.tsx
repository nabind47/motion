import { Link } from "react-router";

import InteractiveButtons from "./components/motions/interactive";
import Presence from "./components/motions/presence";
import Staggering from "./components/motions/stagerring";
import Text from "./components/motions/text";

import "./App.css";

function App() {
  return (
    <div>
      <Link to="/about">Go to About Page</Link>

      <Text title="Welcome to Motion!" />
      <InteractiveButtons />
      <Staggering />

      <Presence />
    </div>
  );
}

export default App;
