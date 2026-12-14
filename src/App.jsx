import { useContext, useEffect, useState } from "react";
import "./App.css";
import DropDown from "./components/dropDown/DropDown";
import { useTheme } from "./context/ThemeContext";
import TwoDimensionBox from "./components/interview/TwoDimensionBox";
// import Timer from "./components/timer/Timer";
import SaveForm from "./components/SaveForm/SaveForm";

function App() {
  return (
    <div>
      {/* <TwoDimensionBox /> */}


      {/* timer component use ref */}
      {/* <Timer /> */}

      {/* save form - showing warning message before leaving the page with unsaved changes */}
      <SaveForm />
    </div>
  )
}

export default App;
