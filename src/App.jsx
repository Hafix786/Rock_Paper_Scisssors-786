import { useState } from "react";
import "./App.css";
import { IsChoseProvider } from "./context/IsChoseContext";
import MainContent from "./components/MainContent";

function App() {
  return (
    <IsChoseProvider>
      <MainContent />
    </IsChoseProvider>
  );
}

export default App;
