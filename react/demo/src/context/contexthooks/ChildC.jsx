import React, { useContext } from 'react'
import { data } from './ChildA'

function ChildC() {

    const {count,setcount} = useContext(data)
  return (
    <div>
        <h1>Hello ChildC</h1>
        <h1>Count : {count}</h1>
        <button onClick={()=>setcount(count+1)}>+</button>
        <button onClick={()=>setcount(count-1)}>-</button>
    </div>
  )
}

export default ChildC