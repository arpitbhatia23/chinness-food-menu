import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import HeroSecotion from "./components/HeroSecotion";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <HeroSecotion />
    </>
  );
}

export default App;
