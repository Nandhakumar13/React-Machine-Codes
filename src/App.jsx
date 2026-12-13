import { useContext, useEffect, useState } from "react";
import "./App.css";
import DropDown from "./components/dropDown/DropDown";
import { useTheme } from "./context/ThemeContext";
import TwoDimensionBox from "./components/interview/TwoDimensionBox";
import Timer from "./components/timer/Timer";

function App() {
  return (
    <div>
      {/* <TwoDimensionBox /> */}


      {/* timer component use ref */}
      <Timer />
    </div>
  )
}

export default App;
