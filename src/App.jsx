import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import MinimalLanding from "./components/LandingPage";

function App() {
  return (
    <div className="bg-neutral-900">
      <MinimalLanding />
    </div>
  );
}

export default App;
