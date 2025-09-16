import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Dashbord from './component/mobile'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='main'>
      <div className='mobile'>
      <Dashbord/>
      </div>
    </div>
  )
}

export default App
