import { useState } from 'react'
import './App.css';
import DropDown from './components/dropDown/DropDown'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <DropDown></DropDown>
    </>
  )
}

export default App
