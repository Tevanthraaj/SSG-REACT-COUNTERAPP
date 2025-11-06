import React from 'react'
import './App.css'
import { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0)
  


  return (
    <>
      <div className='content'>
        <h1 className='head'>
          Counter App
        </h1>
        <h3>
          The current count is {count}
        </h3>
        <button className='add' onClick={() => setCount((count) => count + 1)}>Increment</button>
        <button className='sub' onClick={() => {if(count>0){setCount((count) => count - 1)}}}>Decrement</button>
        <button className='res' onClick={() => setCount((count) => count = 0)}>Reset</button>
      </div>
    </>
  )
}

export default App
