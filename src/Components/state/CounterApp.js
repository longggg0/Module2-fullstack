import React, { useState } from 'react'

export default function CounterApp() {

    const [count,setCount] = useState(0)
    const increment = () =>{
        setCount(count + 1);
    }
  return (
    <div>
      <div>Counter</div>
      <h2>{count}</h2>
      <button onClick={increment}>increment</button>
    </div>
  )
}

 
