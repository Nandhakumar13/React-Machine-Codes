import { useContext, useEffect, useState } from "react";
import "./App.css";
import DropDown from "./components/dropDown/DropDown";
import { useTheme } from "./context/ThemeContext";
import TwoDimensionBox from "./components/interview/TwoDimensionBox";

function App() {
  return (
    <div>
      <TwoDimensionBox />
    </div>
  )
}

export default App;
