import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import { DayPicker } from "react-day-picker";
import 'react-day-picker/style.css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>



      <div id='cali'>

        <DayPicker animate captionLayout="dropdown-years" />
      </div>


    </>

  )
}

export default App
